// =====================================================================
// Secure backend (v7: notifications, activity progress, more dashboard bars; v6: file backup, clearer roll errors; v5: teacher edit, admin delete/monitor/backup/reset, class notices; v4: first-time login, photos, doubts, CSV matching, per-class activities) for ALL roles (Super Admin, Teacher, Student) and MANY schools / classes.
// Every read and write is checked here on the server: a teacher only touches their own classes,
// a student only their own class, one school can never see another school.
// Deploy:  supabase functions deploy api --no-verify-jwt
// (we use our own signed session tokens, see README)
//
// Secrets to set:  SESSION_SECRET (32+ chars), SETUP_KEY, ALLOWED_ORIGINS
// Optional:        STAFF_SESSION_HOURS (default 24), STUDENT_SESSION_DAYS (default 7)
// =====================================================================
import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const db = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  { auth: { persistSession: false, autoRefreshToken: false } },
);
const SECRET = Deno.env.get("SESSION_SECRET") ?? "";
const SETUP_KEY = Deno.env.get("SETUP_KEY") ?? "";
const ALLOWED = (Deno.env.get("ALLOWED_ORIGINS") ?? "*").split(",").map((s) => s.trim());
const STAFF_HOURS = Number(Deno.env.get("STAFF_SESSION_HOURS") ?? "24");
const STUDENT_HOURS = Number(Deno.env.get("STUDENT_SESSION_DAYS") ?? "7") * 24;
const DEFAULT_PASSWORD = "12345678";
const MB = 1024 * 1024;
const IMG = ["image/jpeg", "image/png", "image/webp"];
const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const EXT: Record<string, string> = {
  "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp",
  "application/pdf": "pdf", [DOCX]: "docx",
};
const KINDS: Record<string, { bucket: string; types: string[]; max: number; who: "student" | "staff" | "any" }> = {
  studentphoto: { bucket: "student-photos", types: IMG, max: 2 * MB, who: "staff" },
  support: { bucket: "support-files", types: IMG, max: 5 * MB, who: "any" },
  photo: { bucket: "student-photos", types: IMG, max: 2 * MB, who: "student" },
  leave: { bucket: "leave-attachments", types: [...IMG, "application/pdf"], max: 10 * MB, who: "student" },
  submission: { bucket: "activity-submissions", types: IMG, max: 10 * MB, who: "student" },
  reference: { bucket: "activity-reference-files", types: [...IMG, "application/pdf", DOCX], max: 10 * MB, who: "staff" },
};

// ---------------------------------------------------------------- errors
class HttpError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}
const bad = (m: string) => new HttpError(400, "BAD_REQUEST", m);

function dbErr(e: any) {
  const m = String(e?.message ?? "");
  if (e?.code === "23505") {
    if (m.includes("cls_sec")) return new HttpError(409, "DUPLICATE", "This class and section already exists in this school.");
    if (m.includes("schools_name")) return new HttpError(409, "DUPLICATE", "A school with this name already exists.");
    if (m.includes("roll")) return new HttpError(409, "DUPLICATE", "This roll number already exists in this class.");
    if (m.includes("epid")) return new HttpError(409, "DUPLICATE", "This e-Punjab ID already exists.");
    if (m.includes("username")) return new HttpError(409, "DUPLICATE", "This username already exists.");
    return new HttpError(409, "DUPLICATE", "This entry already exists.");
  }
  if (e?.code === "23P01") {
    return new HttpError(409, "OVERLAP", "You already have a leave application that overlaps these dates.");
  }
  console.error(e);
  return new HttpError(500, "DB_ERROR", "Could not save. Please try again.");
}

// ------------------------------------------------------------ validators
const str = (v: unknown, min: number, max: number, f: string) => {
  const s = String(v ?? "").trim();
  if (s.length < min || s.length > max) throw bad(`${f} must be ${min}-${max} characters.`);
  return s;
};
const opt = (v: unknown, max: number, f: string) => {
  const s = String(v ?? "").trim();
  if (!s) return null;
  if (s.length > max) throw bad(`${f} is too long.`);
  return s;
};
const int = (v: unknown, min: number, max: number, f: string) => {
  const n = Number(v);
  if (!Number.isInteger(n) || n < min || n > max) throw bad(`${f} must be a whole number from ${min} to ${max}.`);
  return n;
};
const uuid = (v: unknown) => {
  const s = String(v ?? "");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s)) throw bad("Invalid id.");
  return s;
};
const mobile = (v: unknown) => {
  const s = String(v ?? "").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  if (!/^[6-9]\d{9}$/.test(s)) throw bad("Mobile number must be a valid 10 digit number.");
  return s;
};
const epid = (v: unknown) => {
  const s = String(v ?? "").trim();
  if (!/^[A-Za-z0-9-]{4,30}$/.test(s)) throw bad("e-Punjab ID is invalid.");
  return s;
};
const username = (v: unknown) => {
  const s = String(v ?? "").trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,30}$/.test(s)) throw bad("Username: 3-30 letters/numbers/dot/dash/underscore.");
  return s;
};
const pw = (v: unknown) => {
  const s = String(v ?? "");
  if (s.length < 8 || s.length > 72) throw bad("Password must be 8-72 characters.");
  return s;
};
function date(v: unknown, f: string) {
  const s = String(v ?? "").trim();
  let y = "", mo = "", d = "";
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) { [y, mo, d] = [m[1], m[2], m[3]]; }
  else {
    m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/);
    if (!m) throw bad(`${f} is invalid (use YYYY-MM-DD).`);
    [d, mo, y] = [m[1].padStart(2, "0"), m[2].padStart(2, "0"), m[3]];
  }
  const iso = `${y}-${mo}-${d}`;
  const dt = new Date(iso + "T00:00:00Z");
  if (isNaN(+dt) || dt.toISOString().slice(0, 10) !== iso) throw bad(`${f} is invalid.`);
  return iso;
}
const search = (v: unknown) =>
  String(v ?? "").trim().slice(0, 60).replace(/[^\p{L}\p{M}\p{N} \-]/gu, "");

const GENDERS = ["male", "female", "other", "prefer_not_to_say"];
function gender(v: unknown, required = true) {
  const s = String(v ?? "").trim().toLowerCase().replace(/[ -]/g, "_");
  if (!s && !required) return null;
  if (!GENDERS.includes(s)) throw bad("Gender must be Male, Female, Other or Prefer not to say.");
  return s;
}
const CATEGORIES = ["question", "technical", "complaint", "request", "other"];
const TSTATUS = ["open", "in_progress", "resolved", "closed"];
function studentFields(b: any, genderRequired = true) {
  return {
    gender: gender(b.gender, genderRequired),
    student_name: str(b.student_name, 2, 80, "Student name"),
    father_name: str(b.father_name, 2, 80, "Father's name"),
    roll_number: int(b.roll_number, 1, 999, "Roll number"),
    dob: date(b.dob, "Date of birth"),
    mobile_number: mobile(b.mobile_number),
    e_punjab_id: epid(b.e_punjab_id),
  };
}

// ---------------------------------------------------------------- crypto
const te = new TextEncoder();
const b64u = (b: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (s: string) =>
  Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

async function derive(password: string, salt: Uint8Array, iters: number) {
  const key = await crypto.subtle.importKey("raw", te.encode(password), "PBKDF2", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: iters }, key, 256));
}
async function hashPw(password: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return `pbkdf2$100000$${b64u(salt)}$${b64u(await derive(password, salt, 100000))}`;
}
async function verifyPw(password: string, stored: string) {
  try {
    const [, it, s, h] = stored.split("$");
    const got = await derive(password, unb64u(s), Number(it));
    const want = unb64u(h);
    if (got.length !== want.length) return false;
    let diff = 0;
    for (let i = 0; i < got.length; i++) diff |= got[i] ^ want[i];
    return diff === 0;
  } catch { return false; }
}
const hmacKey = () =>
  crypto.subtle.importKey("raw", te.encode(SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);

type Who = "student" | "teacher" | "admin";
async function makeToken(sub: string, who: Who, hash: string, hours: number) {
  const payload = { sub, who, pv: hash.slice(-10), exp: Math.floor(Date.now() / 1000) + hours * 3600 };
  const body = b64u(te.encode(JSON.stringify(payload)));
  const sig = b64u(await crypto.subtle.sign("HMAC", await hmacKey(), te.encode(body)));
  return `${body}.${sig}`;
}
async function readToken(t: string) {
  try {
    const [body, sig] = t.split(".");
    if (!body || !sig) return null;
    const ok = await crypto.subtle.verify("HMAC", await hmacKey(), unb64u(sig), te.encode(body));
    if (!ok) return null;
    const p = JSON.parse(new TextDecoder().decode(unb64u(body)));
    return p.exp > Date.now() / 1000 ? p : null;
  } catch { return null; }
}

// ----------------------------------------------------------- shared helpers
async function limit(key: string, max: number, secs: number) {
  const { data, error } = await db.rpc("rate_hit", { p_key: key, p_max: max, p_window: secs });
  if (error) { console.error(error); return; }
  if (data === false) throw new HttpError(429, "RATE_LIMIT", "Too many attempts. Please wait a few minutes and try again.");
}
async function signMap(bucket: string, paths: (string | null | undefined)[]) {
  const list = [...new Set(paths.filter(Boolean) as string[])];
  const out: Record<string, string> = {};
  if (!list.length) return out;
  const { data } = await db.storage.from(bucket).createSignedUrls(list, 3600);
  for (const d of data ?? []) if (d.signedUrl && d.path) out[d.path] = d.signedUrl;
  return out;
}
async function fileExists(bucket: string, path: string) {
  const i = path.lastIndexOf("/");
  const { data } = await db.storage.from(bucket).list(path.slice(0, i), { search: path.slice(i + 1), limit: 1 });
  return !!data?.some((f) => f.name === path.slice(i + 1));
}
async function ownFile(bucket: string, path: unknown, owner: string) {
  const p = String(path ?? "");
  if (!p.startsWith(owner + "/") || p.includes("..") || p.length > 200) throw bad("Invalid file.");
  if (!(await fileExists(bucket, p))) throw bad("Uploaded file was not found. Please upload again.");
  return p;
}
const dropFile = (bucket: string, path?: string | null) =>
  path ? db.storage.from(bucket).remove([path]).catch(() => null) : Promise.resolve();
const strip = (s: any) => { const { password_hash: _p, ...r } = s; return r; };
async function studentOut(s: any) {
  const m = await signMap("student-photos", [s.photo_path]);
  return { ...strip(s), photo_url: s.photo_path ? m[s.photo_path] ?? null : null };
}
const orFilter = (s: string, nameCol: string, epCol: string, rollCol: string) => {
  const like = `%${s}%`;
  return `${nameCol}.ilike.${like},${epCol}.ilike.${like}` + (/^\d{1,3}$/.test(s) ? `,${rollCol}.eq.${s}` : "");
};

// ---------------------------------------------------------------- auth + scope
// Roles:  admin   = Super Admin (all schools, all classes)
//         teacher = one school, only the classes assigned to that teacher
//         student = one class (and so one school)
interface Ctx { who: Who | null; user: any; b: any; ip: string; classIds: string[] | null }
const NONE = "00000000-0000-0000-0000-000000000000";
const STUDENT_SEL = "*, classes(class_name, section, school_id, schools(name, is_active))";

// "who is online" support: remember the last time an account used the site (written at most every 2 minutes)
async function seen(table: string, row: any) {
  if (row.last_seen_at && Date.now() - new Date(row.last_seen_at).getTime() < 120000) return;
  await db.from(table).update({ last_seen_at: new Date().toISOString() }).eq("id", row.id).then(() => null, () => null);
}
async function logLogin(role: string, id: string, name: string, school?: string | null, cls?: string | null) {
  const now = new Date().toISOString();
  await db.from(role === "student" ? "students" : "staff").update({ last_seen_at: now }).eq("id", id).then(() => null, () => null);
  await db.from("login_events").insert({ user_role: role, user_id: id, user_name: name, school_name: school ?? null, class_label: cls ?? null }).then(() => null, () => null);
}
async function adminPw(c: Ctx) {
  await limit(`apw:${c.user.id}`, 10, 900);
  if (!(await verifyPw(String(c.b.password ?? ""), c.user.password_hash))) throw new HttpError(403, "BAD_PASSWORD", "Your admin password is wrong.");
}
async function purgeFiles(files: Record<string, string[]> | null) {
  let n = 0;
  for (const [bucket, paths] of Object.entries(files ?? {})) {
    for (let i = 0; i < paths.length; i += 100) {
      await db.storage.from(bucket).remove(paths.slice(i, i + 100)).then(() => null, () => null);
      n += Math.min(100, paths.length - i);
    }
  }
  return n;
}
async function emptyBucket(bucket: string, prefix = ""): Promise<void> {
  const { data } = await db.storage.from(bucket).list(prefix, { limit: 1000 });
  if (!data?.length) return;
  const join = (n: string) => (prefix ? prefix + "/" : "") + n;
  for (const d of data.filter((f) => !f.id)) await emptyBucket(bucket, join(d.name));
  const files = data.filter((f) => f.id).map((f) => join(f.name));
  if (files.length) {
    await db.storage.from(bucket).remove(files);
    if (data.length >= 1000) await emptyBucket(bucket, prefix);
  }
}

const BUCKETS = ["student-photos", "leave-attachments", "activity-reference-files", "activity-submissions", "support-files"];
async function listBucket(bucket: string, prefix = "", out: string[] = []): Promise<string[]> {
  const join = (n: string) => (prefix ? prefix + "/" : "") + n;
  for (let off = 0; out.length < 20000; off += 1000) {
    const { data } = await db.storage.from(bucket).list(prefix, { limit: 1000, offset: off });
    if (!data?.length) break;
    for (const d of data) { if (d.id) out.push(join(d.name)); else await listBucket(bucket, join(d.name), out); }
    if (data.length < 1000) break;
  }
  return out;
}

async function authenticate(req: Request) {
  const t = req.headers.get("x-session");
  if (!t) return null;
  const p = await readToken(t);
  if (!p) return null;
  if (p.who === "student") {
    const { data } = await db.from("students").select(STUDENT_SEL).eq("id", p.sub).eq("is_active", true).maybeSingle();
    if (!data || data.password_hash.slice(-10) !== p.pv || !data.classes?.schools?.is_active) return null;
    await seen("students", data);
    return { who: "student" as Who, user: data, classIds: [data.class_id] as string[] | null };
  }
  const { data } = await db.from("staff").select("*, schools(name, is_active)").eq("id", p.sub).eq("is_active", true).maybeSingle();
  if (!data || data.role !== p.who || data.password_hash.slice(-10) !== p.pv) return null;
  await seen("staff", data);
  if (data.role === "admin") return { who: "admin" as Who, user: data, classIds: null as string[] | null };
  if (!data.school_id || !data.schools?.is_active) return null;
  if (data.role === "school_admin") {
    // v11: school admin = teacher-like access to EVERY class of the school (new classes appear automatically)
    const { data: all } = await db.from("classes").select("id").eq("school_id", data.school_id);
    return { who: "teacher" as Who, user: data, classIds: (all ?? []).map((x: any) => x.id as string) as string[] | null };
  }
  const { data: tc } = await db.from("teacher_classes").select("class_id, classes(school_id)").eq("staff_id", data.id);
  const classIds = (tc ?? []).filter((x: any) => x.classes?.school_id === data.school_id).map((x: any) => x.class_id as string);
  return { who: "teacher" as Who, user: data, classIds: classIds as string[] | null };
}
function need(c: Ctx, ...roles: Who[]) {
  if (!c.who) throw new HttpError(401, "UNAUTHENTICATED", "Please log in again.");
  if (!roles.includes(c.who)) throw new HttpError(403, "FORBIDDEN", "You are not allowed to do this.");
}
const STAFF: Who[] = ["teacher", "admin"];
const staffOut = (s: any) => ({
  id: s.id, name: s.name, username: s.username, role: s.role, gender: s.gender ?? null,
  school_id: s.school_id ?? null, school_name: s.schools?.name ?? null,
});

// filter a query to a list of class ids (null = no filter, [] = nothing)
const inClasses = (q: any, ids: string[] | null, col = "class_id") =>
  ids === null ? q : ids.length ? q.in(col, ids) : q.eq(col, NONE);

// which classes may this request look at (staff only). Optional school_id / class_id filters narrow it further.
async function resolveScope(c: Ctx, b: any): Promise<string[] | null> {
  let ids = c.classIds;
  if (b?.school_id) {
    const { data } = await db.from("classes").select("id").eq("school_id", uuid(b.school_id));
    const s = new Set((data ?? []).map((x: any) => x.id as string));
    ids = ids ? ids.filter((i) => s.has(i)) : [...s];
  }
  if (b?.class_id) {
    const id = uuid(b.class_id);
    ids = ids ? (ids.includes(id) ? [id] : []) : [id];
  }
  return ids;
}
const canClass = (c: Ctx, id: string) => c.who === "admin" || !!c.classIds?.includes(id);

async function classRow(id: string) {
  const { data } = await db.from("classes").select("id, class_name, section, school_id, schools(name, is_active)").eq("id", id).maybeSingle();
  if (!data) throw new HttpError(404, "NOT_FOUND", "Class not found.");
  return data as any;
}
async function schoolRow(id: string) {
  const { data } = await db.from("schools").select("id, name, is_active").eq("id", id).maybeSingle();
  if (!data) throw new HttpError(404, "NOT_FOUND", "School not found.");
  return data as any;
}
async function validClassIds(schoolId: string, raw: unknown) {
  const ids = Array.isArray(raw) ? [...new Set(raw.map(uuid))] : [];
  if (!ids.length) return [] as string[];
  const { data } = await db.from("classes").select("id").eq("school_id", schoolId).in("id", ids);
  if ((data ?? []).length !== ids.length) throw bad("Some classes do not belong to this school.");
  return ids;
}
async function myClasses(c: Ctx) {
  let q = db.from("classes").select("id, class_name, section, school_id, schools(name)")
    .order("class_name").order("section");
  if (c.classIds) q = c.classIds.length ? q.in("id", c.classIds) : q.eq("id", NONE);
  const { data } = await q;
  return (data ?? []).map((x: any) => ({
    id: x.id, class_name: x.class_name, section: x.section, school_id: x.school_id, school_name: x.schools?.name ?? "",
  }));
}
// a teacher may edit/close an activity only if EVERY class of it is one of their classes
async function assertCanManage(c: Ctx, activityId: string) {
  if (c.who === "admin") return;
  const { data } = await db.from("activity_classes").select("class_id").eq("activity_id", activityId);
  const ids = (data ?? []).map((x: any) => x.class_id as string);
  if (!ids.length || !ids.every((i) => c.classIds?.includes(i))) {
    throw new HttpError(403, "FORBIDDEN", "This activity includes classes that are not yours.");
  }
}
// ---------- in-app notifications (never allowed to break the action that triggers them) ----------
const clip = (v: unknown, n: number) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);
// ---------- v12: real Web Push (native phone notifications, even when the site is closed) ----------
let VAPID_PUBLIC = Deno.env.get("VAPID_PUBLIC") ?? "";
let pushReady = false, pushTried = false;
// keys live in the service-role-only table app_secrets (RLS on, no policies) unless set as function secrets
async function initPush() {
  if (pushReady || pushTried) return pushReady;
  pushTried = true;
  try {
    let pub = VAPID_PUBLIC, priv = Deno.env.get("VAPID_PRIVATE") ?? "";
    if (!pub || !priv) {
      const { data } = await db.from("app_secrets").select("name, value").in("name", ["VAPID_PUBLIC", "VAPID_PRIVATE"]);
      for (const r of data ?? []) { if (r.name === "VAPID_PUBLIC") pub = r.value; if (r.name === "VAPID_PRIVATE") priv = r.value; }
    }
    if (pub && priv) { webpush.setVapidDetails(Deno.env.get("VAPID_SUBJECT") ?? "mailto:becreativethink3@gmail.com", pub, priv); VAPID_PUBLIC = pub; pushReady = true; }
  } catch (e) { console.error("vapid", e); }
  return pushReady;
}
const PUSH_HEAD: Record<string, string> = { activity: "New activity", reminder: "Reminder", notice: "New notice", doubt: "Doubt", leave: "Leave", class: "Class", ticket: "Support", legal: "Terms / Privacy" };
async function sendPush(rows: any[]) {
  try {
    if (!rows.length || !(await initPush())) return;
    const sIds = [...new Set(rows.filter((r) => r.student_id).map((r) => r.student_id as string))];
    const tIds = [...new Set(rows.filter((r) => r.staff_id).map((r) => r.staff_id as string))];
    const subs: any[] = [];
    for (let i = 0; i < sIds.length; i += 200) { const { data } = await db.from("push_subs").select("id, endpoint, p256dh, auth, student_id, staff_id, portal").in("student_id", sIds.slice(i, i + 200)); subs.push(...(data ?? [])); }
    for (let i = 0; i < tIds.length; i += 200) { const { data } = await db.from("push_subs").select("id, endpoint, p256dh, auth, student_id, staff_id, portal").in("staff_id", tIds.slice(i, i + 200)); subs.push(...(data ?? [])); }
    if (!subs.length) return;
    const byUser = new Map<string, any>();
    for (const r of rows) byUser.set((r.student_id ?? r.staff_id) as string, r); // newest row per person
    const dead: string[] = [];
    await Promise.all(subs.map(async (sub) => {
      const r = byUser.get((sub.student_id ?? sub.staff_id) as string); if (!r) return;
      const payload = JSON.stringify({ title: `ThinkDesk · ${PUSH_HEAD[r.kind] ?? "Update"}`, body: clip(r.title, 120), tag: `td-${r.kind}-${r.ref_id ?? ""}`, hash: `#/${sub.portal ?? (sub.student_id ? "student" : "teacher")}` });
      try { await webpush.sendNotification({ endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } }, payload, { TTL: 86400, urgency: "high" }); }
      catch (e: any) { if (e?.statusCode === 404 || e?.statusCode === 410) dead.push(sub.id); else console.error("push", e?.statusCode ?? e); }
    }));
    if (dead.length) await db.from("push_subs").delete().in("id", dead);
  } catch (e) { console.error("sendPush", e); }
}
async function insertNotes(rows: any[]) {
  const { error } = await db.from("notifications").insert(rows);
  if (error) throw error;
  await sendPush(rows);
}
async function notifyStudents(classId: string, kind: string, title: string, body: string | null, ref: string | null, only?: string[]) {
  try {
    if (only && !only.length) return 0;
    let q = db.from("students").select("id").eq("class_id", classId).eq("is_active", true);
    if (only) q = q.in("id", only);
    const { data } = await q.limit(2000);
    const rows = (data ?? []).map((s: any) => ({ student_id: s.id, kind, title: clip(title, 200) || "ThinkDesk", body: body ? clip(body, 300) : null, ref_id: ref }));
    for (let i = 0; i < rows.length; i += 500) await insertNotes(rows.slice(i, i + 500));
    return rows.length;
  } catch (e) { console.error("notifyStudents", e); return 0; }
}
async function notifyTeachers(classId: string, kind: string, title: string, body: string | null, ref: string | null, except?: string) {
  try {
    const { data: tcs } = await db.from("teacher_classes").select("staff_id").eq("class_id", classId);
    const { data: cl } = await db.from("classes").select("school_id").eq("id", classId).maybeSingle();
    const { data: sas } = cl?.school_id ? await db.from("staff").select("id").eq("role", "school_admin").eq("school_id", cl.school_id).eq("is_active", true) : { data: [] as any[] };
    const ids = [...new Set([...(tcs ?? []).map((t: any) => t.staff_id as string), ...(sas ?? []).map((t: any) => t.id as string)])].filter((x) => x !== except);
    const data = ids.map((id) => ({ staff_id: id }));
    const rows = (data ?? []).map((t: any) => ({ staff_id: t.staff_id, kind, title: clip(title, 200) || "ThinkDesk", body: body ? clip(body, 300) : null, ref_id: ref }));
    if (rows.length) await insertNotes(rows);
  } catch (e) { console.error("notifyTeachers", e); }
}
// v11: the privacy/terms documents that apply to this user (a class-specific one beats the "all classes" one)
async function legalDocsFor(c: Ctx) {
  const aud = c.who === "student" ? "student" : "teacher";
  const { data } = await db.from("legal_docs").select("id, kind, audience, class_id, title, body, version, updated_at").eq("audience", aud);
  const out: any[] = [];
  for (const kind of ["terms", "privacy"]) {
    const mine = (data ?? []).filter((d: any) => d.kind === kind);
    const pick = (c.who === "student" ? mine.find((d: any) => d.class_id === c.user.class_id) : null) ?? mine.find((d: any) => !d.class_id);
    if (pick) out.push(pick);
  }
  return out;
}
// work-related alerts for every admin (incoming requests, classes added by teachers)
async function notifyAdmins(kind: string, title: string, body: string | null, ref: string | null) {
  try {
    const { data } = await db.from("staff").select("id").eq("role", "admin").eq("is_active", true);
    const rows = (data ?? []).map((a: any) => ({ staff_id: a.id, kind, title: clip(title, 200) || "ThinkDesk", body: body ? clip(body, 300) : null, ref_id: ref }));
    if (rows.length) await insertNotes(rows);
  } catch (e) { console.error("notifyAdmins", e); }
}
// who of the students of an activity's classes (that this staff member may see) has / has not submitted
async function progressFor(c: Ctx, id: string) {
  const { data: a } = await db.from("activities").select("id, title, status").eq("id", id).maybeSingle();
  if (!a) throw new HttpError(404, "NOT_FOUND", "Activity not found.");
  const { data: links } = await db.from("activity_classes").select("class_id").eq("activity_id", id);
  const cids = (links ?? []).map((l: any) => l.class_id as string).filter((cid) => c.who === "admin" || !!c.classIds?.includes(cid));
  if (!cids.length) throw new HttpError(403, "FORBIDDEN", "This activity is not in your classes.");
  const { data: studs } = await db.from("students").select("id, student_name, roll_number, class_id").in("class_id", cids).eq("is_active", true).order("roll_number").limit(3000);
  const { data: subs } = await db.from("activity_submissions").select("student_id, is_late").eq("activity_id", id).in("class_id", cids);
  const done = new Map((subs ?? []).map((x: any) => [x.student_id as string, !!x.is_late]));
  const all = studs ?? [];
  const pending = all.filter((x: any) => !done.has(x.id));
  return { a, cids, total: all.length, submitted: all.length - pending.length, late: all.filter((x: any) => done.get(x.id) === true).length, pending };
}
const label = (v: unknown, max: number, f: string) => {
  const s = String(v ?? "").trim().replace(/\s+/g, " ");
  if (s.length < 1 || s.length > max || !/^[\p{L}\p{N} .\-]+$/u.test(s)) throw bad(`${f} is invalid.`);
  return s;
};


// CSV rows may leave cells empty: an empty cell never overwrites existing data, but a NEW student needs every field
function csvFields(b: any) {
  const e = (v: unknown) => String(v ?? "").trim();
  return {
    e_punjab_id: epid(b.e_punjab_id),
    student_name: e(b.student_name) ? str(b.student_name, 2, 80, "Student name") : "",
    father_name: e(b.father_name) ? str(b.father_name, 2, 80, "Father's name") : "",
    roll_number: e(b.roll_number) ? int(b.roll_number, 1, 999, "Roll number") : null,
    dob: e(b.dob) ? date(b.dob, "Date of birth") : "",
    mobile_number: e(b.mobile_number) ? mobile(b.mobile_number) : "",
    gender: gender(b.gender, false),
  };
}
const missingForNew = (r: any) =>
  ["student_name", "father_name", "roll_number", "dob", "mobile_number"].filter((k) => r[k] === "" || r[k] === null);

// <<CSVLOGIC  (pure functions, unit tested)
const CSV_FIELDS = ["student_name", "father_name", "roll_number", "dob", "mobile_number", "gender"];
const MATCH_W = { student_name: 30, dob: 25, father_name: 15, roll_number: 15, mobile_number: 15 }; // = 100
const DEFAULT_HIGH = 80, DEFAULT_REVIEW = 70;
function lev(a: string, b: string) {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
const nameKey = (s: unknown) =>
  String(s ?? "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N} ]/gu, " ")
    .split(/\s+/).filter(Boolean).sort().join(" ");
function sim(a: unknown, b: unknown) {
  const x = nameKey(a), y = nameKey(b);
  if (!x || !y) return 0;
  return 1 - lev(x, y) / Math.max(x.length, y.length);
}
// 0-100: how much of the identifying information agrees (name 30, DOB 25, father 15, roll 15, mobile 15)
function matchScore(row: any, ex: any) {
  let s = 0;
  const n = sim(row.student_name, ex.student_name); if (n >= 0.7) s += MATCH_W.student_name * n;
  const f = sim(row.father_name, ex.father_name); if (f >= 0.7) s += MATCH_W.father_name * f;
  if (row.dob && row.dob === ex.dob) s += MATCH_W.dob;
  if (row.roll_number === ex.roll_number) s += MATCH_W.roll_number;
  if (row.mobile_number && row.mobile_number === ex.mobile_number) s += MATCH_W.mobile_number;
  return Math.round(s);
}
// only fields that the CSV actually fills in can change; empty CSV cells never overwrite
function diffFields(row: any, ex: any) {
  const out: { field: string; from: unknown; to: unknown }[] = [];
  for (const f of CSV_FIELDS) {
    const v = row[f];
    if (v === null || v === undefined || v === "") continue;
    if (String(v) !== String(ex[f] ?? "")) out.push({ field: f, from: ex[f] ?? null, to: v });
  }
  return out;
}
interface Plan { status: "new" | "update" | "review" | "unchanged" | "error"; confidence: number; match: any; changes: { field: string; from: unknown; to: unknown }[]; recommended: "create" | "update" | "skip"; reason: string }
function classifyRow(row: any, exact: any, cls: { id: string; school_id: string }, classStudents: any[], high: number, review: number): Plan {
  const fail = (reason: string, confidence = 0): Plan => ({ status: "error", confidence, match: null, changes: [], recommended: "skip", reason });
  const rollClash = (ex: any) => row.roll_number === null ? null : classStudents.find((x) => x.id !== ex?.id && x.roll_number === row.roll_number);
  if (exact) {
    if (exact.school_id !== cls.school_id) return fail("This e-Punjab ID belongs to a student of another school. It was not touched.", 100);
    if (exact.class_id !== cls.id) {
      const changes = diffFields(row, exact).filter((c) => c.field !== "roll_number");
      return { status: "review", confidence: 100, match: exact, changes, recommended: "update", reason: "Same e-Punjab ID, but this student is in another class. Details can be updated; the class will NOT change." };
    }
    const changes = diffFields(row, exact);
    const clash = changes.some((c) => c.field === "roll_number") ? rollClash(exact) : null;
    if (clash) return fail(`Roll number ${row.roll_number} is already used by ${clash.student_name}.`, 100);
    if (!changes.length) return { status: "unchanged", confidence: 100, match: exact, changes, recommended: "skip", reason: "Already up to date." };
    return { status: "update", confidence: 100, match: exact, changes, recommended: "update", reason: "Same e-Punjab ID." };
  }
  let best: any = null, bs = 0;
  for (const st of classStudents) { const sc = matchScore(row, st); if (sc > bs) { bs = sc; best = st; } }
  if (best && bs >= review) {
    const changes = diffFields(row, best);
    const clash = changes.some((c) => c.field === "roll_number") ? rollClash(best) : null;
    if (clash) return fail(`Looks like ${best.student_name}, but roll number ${row.roll_number} is used by ${clash.student_name}. Please check manually.`, bs);
    return {
      status: "review", confidence: bs, match: best, changes, recommended: bs >= high ? "update" : "skip",
      reason: (bs >= high ? "High-confidence match: details look like the same student." : "Possible match: please check carefully.") + " The CSV has a different e-Punjab ID, which will NOT be changed.",
    };
  }
  const clash = rollClash(null);
  if (clash) return fail(`Roll number ${row.roll_number} is already used in this class by ${clash.student_name}.`, bs);
  return { status: "new", confidence: bs, match: null, changes: [], recommended: "create", reason: "New student." };
}
// CSVLOGIC>>

async function attachPaths(raw: unknown, owner: string, max = 3) {
  if (raw === undefined || raw === null) return [] as string[];
  if (!Array.isArray(raw) || raw.length > max) throw bad(`You can attach up to ${max} screenshots.`);
  const out: string[] = [];
  for (const p of [...new Set(raw.map(String))]) out.push(await ownFile("support-files", p, owner));
  return out;
}
async function msgsOut(msgs: any[]) {
  const m = await signMap("support-files", msgs.flatMap((x) => (x.attachments ?? []) as string[]));
  return msgs.map((x) => ({ ...x, attachments: ((x.attachments ?? []) as string[]).map((p) => ({ path: p, url: m[p] ?? null })) }));
}


async function loadDoubt(c: Ctx, id: string) {
  const { data: d } = await db.from("doubts")
    .select("*, activities(title), students(student_name, roll_number), classes(class_name, section)").eq("id", id).maybeSingle();
  const ok = d && (c.who === "student" ? d.student_id === c.user.id : canClass(c, d.class_id));
  if (!ok) throw new HttpError(404, "NOT_FOUND", "Question not found.");
  return d as any;
}
function csvCfg(b: any) {
  const high = Math.min(100, Math.max(60, Number(b?.high) || DEFAULT_HIGH));
  const review = Math.min(high, Math.max(50, Number(b?.review) || DEFAULT_REVIEW));
  return { high, review };
}
const STU_SEL = "id, class_id, school_id, student_name, father_name, roll_number, dob, mobile_number, e_punjab_id, gender, is_active";
async function planImport(cls: any, rawRows: unknown, high: number, review: number) {
  if (!Array.isArray(rawRows) || !rawRows.length || rawRows.length > 200) throw bad("Send 1 to 200 rows.");
  const { data: inClass } = await db.from("students").select(STU_SEL).eq("class_id", cls.id);
  const parsed = rawRows.map((r: any, i: number) => {
    try { const row = csvFields(r ?? {}); return { row_no: i + 1, row, err: "" }; }
    catch (e) { return { row_no: i + 1, row: null as any, err: e instanceof HttpError ? e.message : "Invalid row." }; }
  });
  const eps = [...new Set(parsed.filter((p) => p.row).map((p) => p.row.e_punjab_id as string))];
  const variants = [...new Set(eps.flatMap((x) => [x, x.toUpperCase(), x.toLowerCase()]))];
  const found = variants.length ? (await db.from("students").select(STU_SEL).in("e_punjab_id", variants)).data ?? [] : [];
  const byEp = new Map(found.map((s: any) => [String(s.e_punjab_id).toLowerCase(), s]));
  const seenEp = new Map<string, number>(), seenRoll = new Map<number, number>();
  const out: any[] = [];
  for (const p of parsed) {
    if (!p.row) { out.push({ row: p.row_no, status: "error", confidence: 0, match: null, changes: [], recommended: "skip", reason: p.err, data: null }); continue; }
    const key = p.row.e_punjab_id.toLowerCase();
    if (seenEp.has(key)) { out.push({ row: p.row_no, status: "error", confidence: 0, match: null, changes: [], recommended: "skip", reason: `Same e-Punjab ID as row ${seenEp.get(key)} of this file.`, data: p.row }); continue; }
    seenEp.set(key, p.row_no);
    const plan = classifyRow(p.row, byEp.get(key) ?? null, cls, inClass ?? [], high, review);
    if (plan.status === "new") {
      const miss = missingForNew(p.row);
      if (miss.length) { out.push({ row: p.row_no, ...plan, status: "error", recommended: "skip", reason: `A new student needs: ${miss.join(", ")}.`, match: null, data: p.row }); continue; }
      if (seenRoll.has(p.row.roll_number)) { out.push({ row: p.row_no, ...plan, status: "error", recommended: "skip", reason: `Roll number ${p.row.roll_number} is also used in row ${seenRoll.get(p.row.roll_number)} of this file.`, match: null, data: p.row }); continue; }
      seenRoll.set(p.row.roll_number, p.row_no);
    }
    out.push({ row: p.row_no, ...plan, data: p.row, missing: missingForNew(p.row) });
  }
  return out as (Plan & { row: number; data: any })[];
}

// ------------------------------------------------------------- handlers
type Handler = (c: Ctx) => Promise<unknown>;
const handlers: Record<string, Handler> = {
  // ---------- public ----------
  async setup_status() {
    const { count } = await db.from("staff").select("id", { count: "exact", head: true });
    return { needsSetup: (count ?? 0) === 0 };
  },
  async setup_admin({ b, ip }) {
    await limit(`setup:${ip}`, 5, 3600);
    if (!SETUP_KEY || b.setup_key !== SETUP_KEY) throw new HttpError(403, "FORBIDDEN", "Invalid setup key.");
    const { count } = await db.from("staff").select("id", { count: "exact", head: true });
    if ((count ?? 0) > 0) throw new HttpError(409, "EXISTS", "Setup is already done.");
    const { error } = await db.from("staff").insert({
      name: str(b.name, 2, 80, "Name"), username: username(b.username), role: "admin",
      password_hash: await hashPw(pw(b.password)),
    });
    if (error) throw dbErr(error);
    return { ok: true };
  },
  // school + class names only (no personal data): used by the student login dropdowns
  async directory({ ip }) {
    await limit(`dir:${ip}`, 60, 60);
    const { data } = await db.from("schools").select("id, name, classes(id, class_name, section)").eq("is_active", true).order("name");
    return {
      schools: (data ?? []).map((s: any) => ({
        id: s.id, name: s.name,
        classes: (s.classes ?? []).sort((a: any, b: any) =>
          `${a.class_name} ${a.section}`.localeCompare(`${b.class_name} ${b.section}`, undefined, { numeric: true })),
      })),
    };
  },
  async login_staff({ b, ip }) {
    const u = username(b.username);
    await limit(`lf:${ip}:${u}`, 8, 900);
    await limit(`lfi:${ip}`, 40, 900);
    const { data: s } = await db.from("staff").select("*, schools(name, is_active)").eq("username", u).eq("is_active", true).maybeSingle();
    if (!s || !(await verifyPw(String(b.password ?? ""), s.password_hash))) {
      throw new HttpError(401, "INVALID", "Invalid username or password.");
    }
    if (s.role !== "admin" && (!s.school_id || !s.schools?.is_active)) {
      throw new HttpError(403, "SCHOOL_OFF", "Your school is not active. Please contact the admin.");
    }
    await logLogin(s.role, s.id, s.name, s.schools?.name);
    return { token: await makeToken(s.id, s.role, s.password_hash, STAFF_HOURS), staff: staffOut(s) };
  },
  async login_student({ b, ip }) {
    const classId = uuid(b.class_id);
    const roll = int(b.roll_number, 1, 999, "Roll number");
    await limit(`ls:${ip}:${classId}:${roll}`, 8, 900);
    await limit(`lsi:${ip}`, 40, 900);
    const { data: s } = await db.from("students").select(STUDENT_SEL)
      .eq("class_id", classId).eq("roll_number", roll).eq("is_active", true).maybeSingle();
    const fail = () => new HttpError(401, "INVALID", "Invalid login details.");
    if (b.first_time === true) {
      // FIRST LOGIN, no password: allowed only while the account has never been activated,
      // and only with the correct e-Punjab ID + date of birth. The student must then set a password.
      await limit(`lsf:${ip}:${classId}:${roll}`, 6, 900);
      let d = "";
      try { d = date(b.dob, "dob"); } catch { /* ignore */ }
      if (!s || !s.classes?.schools?.is_active || !s.must_change_password) throw fail();
      if (String(b.e_punjab_id ?? "").trim().toLowerCase() !== s.e_punjab_id.toLowerCase() || d !== s.dob) throw fail();
      await logLogin("student", s.id, s.student_name, s.classes?.schools?.name, `${s.classes?.class_name} ${s.classes?.section}`);
      return { token: await makeToken(s.id, "student", s.password_hash, STUDENT_HOURS), student: await studentOut(s) };
    }
    if (!s || !s.classes?.schools?.is_active || !(await verifyPw(String(b.password ?? ""), s.password_hash))) throw fail();
    if (s.must_change_password) {
      // account still on the default password: also prove identity with e-Punjab ID + date of birth
      let d = "";
      try { d = date(b.dob, "dob"); } catch { /* ignore */ }
      if (String(b.e_punjab_id ?? "").trim().toLowerCase() !== s.e_punjab_id.toLowerCase() || d !== s.dob) throw fail();
    }
    await logLogin("student", s.id, s.student_name, s.classes?.schools?.name, `${s.classes?.class_name} ${s.classes?.section}`);
    return { token: await makeToken(s.id, "student", s.password_hash, STUDENT_HOURS), student: await studentOut(s) };
  },

  // ---------- any logged-in user ----------
  async me(c) { need(c, "student"); return { student: await studentOut(c.user) }; },
  async staff_me(c) { need(c, ...STAFF); return { staff: staffOut(c.user) }; },
  async change_password(c) {
    // everybody can change ONLY their own password. Admin passwords can be reset only by an admin.
    need(c, "student", ...STAFF);
    await limit(`cp:${c.user.id}`, 10, 900);
    // a student on the first-login flow already proved identity (e-Punjab ID + DOB) so no old password is asked
    const firstLogin = c.who === "student" && c.user.must_change_password === true;
    if (!firstLogin && !(await verifyPw(String(c.b.old_password ?? ""), c.user.password_hash))) {
      throw new HttpError(401, "INVALID", "Current password is wrong.");
    }
    const np = pw(c.b.new_password);
    if (np === DEFAULT_PASSWORD) throw bad("Please choose a different password, not the default one.");
    const hash = await hashPw(np);
    const isStudent = c.who === "student";
    const { error } = await db.from(isStudent ? "students" : "staff")
      .update(isStudent ? { password_hash: hash, must_change_password: false } : { password_hash: hash })
      .eq("id", c.user.id);
    if (error) throw dbErr(error);
    return { token: await makeToken(c.user.id, c.who!, hash, isStudent ? STUDENT_HOURS : STAFF_HOURS) };
  },
  async upload_url(c) {
    need(c, "student", ...STAFF);
    const k = KINDS[String(c.b.kind)];
    if (!k) throw bad("Invalid upload type.");
    if ((k.who === "student" && c.who !== "student") || (k.who === "staff" && c.who === "student")) throw new HttpError(403, "FORBIDDEN", "Not allowed.");
    await limit(`up:${c.user.id}`, 40, 3600);
    const type = String(c.b.type ?? "");
    const size = Number(c.b.size);
    if (!k.types.includes(type)) throw bad("This file type is not allowed.");
    if (!Number.isFinite(size) || size <= 0 || size > k.max) throw bad(`File must be smaller than ${k.max / MB} MB.`);
    const path = `${c.user.id}/${crypto.randomUUID()}.${EXT[type]}`;
    const { data, error } = await db.storage.from(k.bucket).createSignedUploadUrl(path);
    if (error || !data) { console.error(error); throw new HttpError(500, "STORAGE", "Could not start upload."); }
    return { path, signedUrl: data.signedUrl };
  },

  // ---------- student ----------
  async update_profile(c) {
    need(c, "student");
    const upd: Record<string, unknown> = {};
    if (c.b.mobile_number !== undefined) upd.mobile_number = mobile(c.b.mobile_number);
    if (c.b.photo_path) upd.photo_path = await ownFile("student-photos", c.b.photo_path, c.user.id);
    if (!Object.keys(upd).length) throw bad("Nothing to update.");
    const { data, error } = await db.from("students").update(upd).eq("id", c.user.id)
      .select(STUDENT_SEL).single();
    if (error) throw dbErr(error);
    if (upd.photo_path && c.user.photo_path && c.user.photo_path !== upd.photo_path) await dropFile("student-photos", c.user.photo_path);
    return { student: await studentOut(data) };
  },
  async create_leave(c) {
    need(c, "student");
    await limit(`leave:${c.user.id}`, 10, 3600);
    const start = date(c.b.leave_start_date, "Start date");
    const end = date(c.b.leave_end_date, "End date");
    if (end < start) throw bad("End date cannot be before the start date.");
    if ((+new Date(end) - +new Date(start)) / 86400000 > 365) throw bad("Leave period is too long.");
    let attachment_path: string | null = null;
    let attachment_name: string | null = null;
    if (c.b.attachment_path) {
      attachment_path = await ownFile("leave-attachments", c.b.attachment_path, c.user.id);
      attachment_name = opt(c.b.attachment_name, 120, "File name");
    }
    const s = c.user;
    const { data, error } = await db.from("leave_applications").insert({
      student_id: s.id, class_id: s.class_id, school_id: s.school_id,
      student_name_snapshot: s.student_name, father_name_snapshot: s.father_name,
      school_snapshot: s.classes.schools.name, class_snapshot: s.classes.class_name, section_snapshot: s.classes.section,
      roll_number_snapshot: s.roll_number, e_punjab_id_snapshot: s.e_punjab_id,
      subject: str(c.b.subject, 3, 150, "Subject"), leave_start_date: start, leave_end_date: end,
      reason: str(c.b.reason, 5, 2000, "Reason"), attachment_path, attachment_name,
    }).select("id, submitted_at").single();
    if (error) { if (attachment_path) await dropFile("leave-attachments", attachment_path); throw dbErr(error); }
    await notifyTeachers(s.class_id, "leave", s.student_name, `${start} to ${end}`, data.id);
    return { id: data.id, submitted_at: data.submitted_at };
  },
  async my_leaves(c) {
    need(c, "student");
    const { data } = await db.from("leave_applications").select("*").eq("student_id", c.user.id)
      .order("submitted_at", { ascending: false }).limit(100);
    const m = await signMap("leave-attachments", (data ?? []).map((l) => l.attachment_path));
    return { leaves: (data ?? []).map((l) => ({ ...l, attachment_url: l.attachment_path ? m[l.attachment_path] ?? null : null })) };
  },
  async student_activities(c) {
    need(c, "student");
    const { data: links } = await db.from("activity_classes").select("activity_id").eq("class_id", c.user.class_id);
    const ids = (links ?? []).map((l: any) => l.activity_id as string);
    if (!ids.length) return { activities: [] };
    const { data: acts } = await db.from("activities").select("*").in("id", ids).in("status", ["published", "closed", "completed"])
      .order("created_at", { ascending: false }).limit(100);
    const { data: subs } = await db.from("activity_submissions").select("*").eq("student_id", c.user.id);
    const refs = await signMap("activity-reference-files", (acts ?? []).map((a) => a.reference_file_path));
    const shots = await signMap("activity-submissions", (subs ?? []).flatMap((s) => [s.screenshot_path, ...(s.extra_paths ?? [])]));
    const byAct = new Map((subs ?? []).map((s) => [s.activity_id, s]));
    const now = new Date();
    return {
      activities: (acts ?? []).filter((a) => !a.start_at || new Date(a.start_at) <= now).map((a) => {
        const s = byAct.get(a.id);
        return {
          ...a, created_by: undefined,
          reference_url: a.reference_file_path ? refs[a.reference_file_path] ?? null : null,
          submission: s ? { ...s, screenshot_url: shots[s.screenshot_path] ?? null, extra_urls: (s.extra_paths ?? []).map((x: string) => shots[x]).filter(Boolean) } : null,
          can_submit: a.status === "published" && (!s || a.allow_resubmit),
        };
      }),
    };
  },
  async submit_activity(c) {
    need(c, "student");
    await limit(`sub:${c.user.id}`, 20, 3600);
    const id = uuid(c.b.activity_id);
    const { data: link } = await db.from("activity_classes").select("activity_id").eq("activity_id", id).eq("class_id", c.user.class_id).maybeSingle();
    if (!link) throw new HttpError(404, "NOT_FOUND", "This activity is not open for submissions.");
    const { data: a } = await db.from("activities").select("*").eq("id", id).eq("status", "published").maybeSingle();
    if (!a || (a.start_at && new Date(a.start_at) > new Date())) throw new HttpError(404, "NOT_FOUND", "This activity is not open for submissions.");
    const { data: old } = await db.from("activity_submissions").select("*").eq("activity_id", id).eq("student_id", c.user.id).maybeSingle();
    if (old && !a.allow_resubmit) throw new HttpError(409, "DUPLICATE", "You have already submitted this activity.");
    const need_n = Number(a.required_images ?? 1) || 1;
    const rawPaths: unknown[] = Array.isArray(c.b.screenshot_paths) ? c.b.screenshot_paths : (c.b.screenshot_path ? [c.b.screenshot_path] : []);
    if (rawPaths.length !== need_n) throw bad(`This activity needs exactly ${need_n} image${need_n === 1 ? "" : "s"}.`);
    if (new Set(rawPaths.map(String)).size !== rawPaths.length) throw bad("Please upload different images.");
    const allPaths: string[] = [];
    for (const rp of rawPaths) allPaths.push(await ownFile("activity-submissions", rp, c.user.id));
    const path = allPaths[0];
    const row = {
      screenshot_path: path, extra_paths: allPaths.slice(1), description: opt(c.b.description, 1000, "Description"),
      is_late: !!a.deadline && new Date() > new Date(a.deadline), submitted_at: new Date().toISOString(),
    };
    const s = c.user;
    const q = old
      ? db.from("activity_submissions").update(row).eq("id", old.id)
      : db.from("activity_submissions").insert({
          ...row, activity_id: id, student_id: s.id, student_name_snapshot: s.student_name,
          roll_number_snapshot: s.roll_number, e_punjab_id_snapshot: s.e_punjab_id,
          class_id: s.class_id, school_id: s.school_id, school_snapshot: s.classes.schools.name,
          class_snapshot: s.classes.class_name, section_snapshot: s.classes.section,
        });
    const { error } = await q;
    if (error) { for (const x of allPaths) await dropFile("activity-submissions", x); throw dbErr(error); }
    if (old) { await dropFile("activity-submissions", old.screenshot_path); for (const x of old.extra_paths ?? []) await dropFile("activity-submissions", x); }
    return { ok: true, is_late: row.is_late };
  },

  // ---------- teacher + admin ----------
  async my_classes(c) {
    need(c, ...STAFF);
    const classes = await myClasses(c);
    let schools: any[] = [];
    if (c.who === "admin") {
      const { data } = await db.from("schools").select("id, name, is_active").order("name");
      schools = data ?? [];
    } else if (c.user.school_id) {
      schools = [{ id: c.user.school_id, name: c.user.schools?.name ?? "", is_active: true }];
    }
    return { classes, schools };
  },
  async dashboard(c) {
    need(c, ...STAFF);
    const ids = await resolveScope(c, c.b);
    const cnt = async (table: string) => {
      const { count } = await inClasses(db.from(table).select("id", { count: "exact", head: true }), ids);
      return count ?? 0;
    };
    let activities = 0;
    let actIds: string[] | null = null;
    if (ids === null) {
      activities = (await db.from("activities").select("id", { count: "exact", head: true })).count ?? 0;
    } else if (ids.length) {
      const { data } = await db.from("activity_classes").select("activity_id").in("class_id", ids);
      actIds = [...new Set((data ?? []).map((x: any) => x.activity_id as string))];
      activities = actIds.length;
    } else actIds = [];
    const [students, leaves, submissions] = await Promise.all([cnt("students"), cnt("leave_applications"), cnt("activity_submissions")]);
    const out: Record<string, number> = { students, leaves, activities, submissions };
    // gender split of the students in scope (real counts from the database)
    for (const g of [...GENDERS]) {
      const { count } = await inClasses(db.from("students").select("id", { count: "exact", head: true }).eq("gender", g), ids);
      out[`students_${g}`] = count ?? 0;
    }
    out.students_unspecified = students - GENDERS.reduce((n, g) => n + out[`students_${g}`], 0);
    // more bars: real counts, same scope as the gender split
    const today = new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);
    const head = (t: string) => db.from(t).select("id", { count: "exact", head: true });
    const jobs: [string, () => any][] = [];
    for (const st of ["published", "draft", "closed", "completed", "archived"]) {
      jobs.push([`act_${st}`, () => { let q = head("activities").eq("status", st); if (actIds !== null) q = actIds.length ? q.in("id", actIds) : q.eq("id", NONE); return q; }]);
    }
    for (const st of ["open", "answered", "resolved"]) jobs.push([`doubts_${st}`, () => inClasses(head("doubts").eq("status", st), ids)]);
    jobs.push(["subs_ontime", () => inClasses(head("activity_submissions").eq("is_late", false), ids)]);
    jobs.push(["subs_late", () => inClasses(head("activity_submissions").eq("is_late", true), ids)]);
    jobs.push(["leaves_now", () => inClasses(head("leave_applications").lte("leave_start_date", today).gte("leave_end_date", today), ids)]);
    jobs.push(["leaves_upcoming", () => inClasses(head("leave_applications").gt("leave_start_date", today), ids)]);
    jobs.push(["leaves_past", () => inClasses(head("leave_applications").lt("leave_end_date", today), ids)]);
    jobs.push(["students_photo", () => inClasses(head("students").not("photo_path", "is", null), ids)]);
    try {
      const res = await Promise.all(jobs.map(([, f]) => f()));
      jobs.forEach(([k], i) => { out[k] = res[i].count ?? 0; });
    } catch (e) { console.error("dashboard bars", e); }
    if (c.who === "admin") {
      const sid = c.b.school_id ? uuid(c.b.school_id) : null;
      const cnt2 = async (t: string, col: string, extra?: (q: any) => any) => {
        let q = db.from(t).select("id", { count: "exact", head: true });
        if (sid) q = q.eq(col, sid);
        if (extra) q = extra(q);
        return (await q).count ?? 0;
      };
      out.schools = sid ? 1 : await cnt2("schools", "id");
      out.classes = await cnt2("classes", "school_id");
      out.teachers = await cnt2("staff", "school_id", (q) => q.eq("role", "teacher"));
      out.staff_total = sid ? out.teachers : await cnt2("staff", "id");
      out.open_tickets = await cnt2("tickets", "school_id", (q) => q.in("status", ["open", "in_progress"]));
      for (const st of ["open", "in_progress", "resolved", "closed"]) out[`tickets_${st}`] = await cnt2("tickets", "school_id", (q) => q.eq("status", st));
    }
    return out;
  },
  async students_list(c) {
    need(c, ...STAFF);
    let ids = await resolveScope(c, c.b);
    if (c.b.section || c.b.class_name) {
      let cq = db.from("classes").select("id");
      if (c.b.section) cq = cq.ilike("section", label(c.b.section, 10, "Section"));
      if (c.b.class_name) cq = cq.ilike("class_name", label(c.b.class_name, 20, "Class"));
      const { data: cl } = await cq;
      const ok = new Set((cl ?? []).map((x: any) => x.id as string));
      ids = ids ? ids.filter((i) => ok.has(i)) : [...ok];
    }
    let q = inClasses(db.from("students").select("*, classes(class_name, section, schools(name))").order("roll_number").limit(1000), ids);
    if (c.b.gender) q = q.eq("gender", gender(c.b.gender));
    const { data } = await q;
    const m = await signMap("student-photos", (data ?? []).map((s: any) => s.photo_path));
    return {
      students: (data ?? []).map((s: any) => ({
        ...strip(s), classes: undefined,
        class_name: s.classes?.class_name ?? "", section: s.classes?.section ?? "", school_name: s.classes?.schools?.name ?? "",
        photo_url: s.photo_path ? m[s.photo_path] ?? null : null,
      })),
    };
  },
  async add_student(c) {
    need(c, ...STAFF);
    const classId = uuid(c.b.class_id);
    if (!canClass(c, classId)) throw new HttpError(403, "FORBIDDEN", "You cannot add students to this class.");
    const cls = await classRow(classId);
    const { data, error } = await db.from("students").insert({
      ...studentFields(c.b), class_id: cls.id, school_id: cls.school_id, password_hash: await hashPw(DEFAULT_PASSWORD),
      must_change_password: true, created_by: c.user.id,
    }).select("id").single();
    if (error) throw dbErr(error);
    return { ok: true, id: data.id };
  },
  async leaves_list(c) {
    need(c, ...STAFF);
    const ids = await resolveScope(c, c.b);
    let q = inClasses(
      db.from("leave_applications").select("*, students(photo_path, mobile_number)")
        .order("submitted_at", { ascending: false }).limit(500), ids);
    if (c.b.from) q = q.gte("leave_end_date", date(c.b.from, "From date"));
    if (c.b.to) q = q.lte("leave_start_date", date(c.b.to, "To date"));
    const s = search(c.b.q);
    if (s) q = q.or(orFilter(s, "student_name_snapshot", "e_punjab_id_snapshot", "roll_number_snapshot"));
    const { data, error } = await q;
    if (error) throw dbErr(error);
    const att = await signMap("leave-attachments", (data ?? []).map((l: any) => l.attachment_path));
    const ph = await signMap("student-photos", (data ?? []).map((l: any) => l.students?.photo_path));
    return {
      leaves: (data ?? []).map((l: any) => ({
        ...l, mobile_number: l.students?.mobile_number ?? null,
        attachment_url: l.attachment_path ? att[l.attachment_path] ?? null : null,
        photo_url: l.students?.photo_path ? ph[l.students.photo_path] ?? null : null, students: undefined,
      })),
    };
  },
  async activities_list(c) {
    need(c, ...STAFF);
    const ids = await resolveScope(c, c.b);
    const { data: links } = await db.from("activity_classes")
      .select("activity_id, class_id, classes(class_name, section, schools(name))");
    const mine = (cid: string) => ids === null || ids.includes(cid);
    const own = (cid: string) => c.who === "admin" || !!c.classIds?.includes(cid);
    const byAct = new Map<string, any[]>();
    for (const l of links ?? []) {
      if (!byAct.has(l.activity_id)) byAct.set(l.activity_id, []);
      byAct.get(l.activity_id)!.push(l);
    }
    let aq = db.from("activities").select("*").order("created_at", { ascending: false }).limit(200);
    if (ids !== null) {
      const visible = [...byAct.entries()].filter(([, ls]) => ls.some((l) => mine(l.class_id))).map(([id]) => id);
      if (!visible.length) return { activities: [] };
      aq = aq.in("id", visible);
    }
    const { data } = await aq;
    let sq = db.from("activity_submissions").select("activity_id, class_id");
    sq = inClasses(sq, ids);
    const { data: subs } = await sq;
    const counts: Record<string, number> = {};
    for (const s of subs ?? []) counts[s.activity_id] = (counts[s.activity_id] ?? 0) + 1;
    const refs = await signMap("activity-reference-files", (data ?? []).map((a) => a.reference_file_path));
    const { data: cc } = await db.rpc("class_student_counts", { p_ids: [...new Set((links ?? []).map((l: any) => l.class_id as string))] });
    const perClass = new Map((cc ?? []).map((x: any) => [x.class_id as string, Number(x.n)]));
    return {
      activities: (data ?? []).map((a) => {
        const ls = byAct.get(a.id) ?? [];
        const shown = ls.filter((l) => own(l.class_id));
        return {
          ...a, submission_count: counts[a.id] ?? 0,
          class_total: ls.filter((l) => mine(l.class_id)).reduce((n, l) => n + (perClass.get(l.class_id) ?? 0), 0),
          reference_url: a.reference_file_path ? refs[a.reference_file_path] ?? null : null,
          can_edit: c.who === "admin" || (ls.length > 0 && ls.every((l) => own(l.class_id))),
          siblings: c.who === "admin" ? (data ?? []).filter((x) => x.group_id && x.group_id === a.group_id && x.id !== a.id).map((x) => {
            const l = (byAct.get(x.id) ?? [])[0];
            return { id: x.id, status: x.status, label: l ? `${l.classes?.class_name ?? ""} ${l.classes?.section ?? ""}`.trim() : "" };
          }) : [],
          class_ids: shown.map((l) => l.class_id),
          classes: shown.map((l) => ({
            id: l.class_id, class_name: l.classes?.class_name ?? "", section: l.classes?.section ?? "",
            school_name: l.classes?.schools?.name ?? "",
          })),
        };
      }),
    };
  },
  // ONE activity record PER CLASS: closing 5-A never touches 5-B. Copies share content (and group_id).
  async save_activity(c) {
    need(c, ...STAFF);
    const b = c.b;
    const when = (v: unknown, f: string) => {
      if (!v) return null;
      const d = new Date(String(v));
      if (isNaN(+d)) throw bad(`${f} is invalid.`);
      return d.toISOString();
    };
    const f: Record<string, unknown> = {
      title: str(b.title, 3, 150, "Title"), description: str(b.description, 3, 4000, "Description"),
      instructions: opt(b.instructions, 4000, "Instructions"), deadline: when(b.deadline, "Deadline"),
      start_at: when(b.start_at, "Start date"), allow_resubmit: !!b.allow_resubmit,
      required_images: b.required_images === undefined || b.required_images === null || b.required_images === "" ? 1 : int(b.required_images, 1, 10, "Required images"),
    };
    if (f.start_at && f.deadline && String(f.deadline) < String(f.start_at)) throw bad("Deadline cannot be before the start date.");
    const refUsedElsewhere = async (path: string | null | undefined, exceptId?: string) => {
      if (!path) return true;
      let q = db.from("activities").select("id", { count: "exact", head: true }).eq("reference_file_path", path);
      if (exceptId) q = q.neq("id", exceptId);
      return ((await q).count ?? 0) > 0;
    };
    if (b.id) {
      // edit ONE class's activity
      const { data: old } = await db.from("activities").select("*").eq("id", uuid(b.id)).maybeSingle();
      if (!old) throw new HttpError(404, "NOT_FOUND", "Activity not found.");
      await assertCanManage(c, old.id);
      if (b.reference_file_path) {
        f.reference_file_path = await ownFile("activity-reference-files", b.reference_file_path, c.user.id);
        f.reference_file_name = opt(b.reference_file_name, 120, "File name");
      } else if (b.remove_reference) { f.reference_file_path = null; f.reference_file_name = null; }
      const { error } = await db.from("activities").update(f).eq("id", old.id);
      if (error) throw dbErr(error);
      if ("reference_file_path" in f && old.reference_file_path && f.reference_file_path !== old.reference_file_path
        && !(await refUsedElsewhere(old.reference_file_path, old.id))) await dropFile("activity-reference-files", old.reference_file_path);
      return { ok: true, created: 0 };
    }
    const classIds = Array.isArray(b.class_ids) ? [...new Set(b.class_ids.map(uuid))] as string[] : [];
    if (!classIds.length || classIds.length > 100) throw bad("Choose at least one class.");
    for (const id of classIds) if (!canClass(c, id)) throw new HttpError(403, "FORBIDDEN", "You cannot post to one of these classes.");
    const { data: found } = await db.from("classes").select("id").in("id", classIds);
    if ((found ?? []).length !== classIds.length) throw bad("Invalid class.");
    let ref: string | null = null, refName: string | null = null;
    if (b.reference_file_path) {
      ref = await ownFile("activity-reference-files", b.reference_file_path, c.user.id);
      refName = opt(b.reference_file_name, 120, "File name");
    }
    const status = b.status === "draft" ? "draft" : "published";
    const group_id = crypto.randomUUID();
    const made: string[] = [];
    const madeAt: [string, string][] = [];
    for (const class_id of classIds) {
      const { data, error } = await db.from("activities").insert({
        ...f, status, created_by: c.user.id, group_id, reference_file_path: ref, reference_file_name: refName,
      }).select("id").single();
      let err = error;
      if (!err) {
        made.push(data!.id); madeAt.push([data!.id, class_id]);
        err = (await db.from("activity_classes").insert({ activity_id: data!.id, class_id })).error;
      }
      if (err) { if (made.length) await db.from("activities").delete().in("id", made); throw dbErr(err); }
    }
    if (status === "published" && (!f.start_at || new Date(String(f.start_at)) <= new Date())) {
      for (const [aid, cid] of madeAt) await notifyStudents(cid, "activity", String(f.title), null, aid);
    }
    return { ok: true, created: made.length };
  },
  async set_activity_status(c) {
    need(c, ...STAFF);
    const id = uuid(c.b.id);
    const status = String(c.b.status);
    const NEXT: Record<string, string[]> = {
      draft: ["published", "archived"], published: ["completed", "closed", "archived"],
      closed: ["published", "archived"], completed: ["published", "archived"], archived: ["closed"],
    };
    if (!Object.hasOwn(NEXT, status)) throw bad("Invalid status.");
    await assertCanManage(c, id);
    const { data: a } = await db.from("activities").select("status, title, start_at").eq("id", id).maybeSingle();
    if (!a) throw new HttpError(404, "NOT_FOUND", "Activity not found.");
    if (!NEXT[a.status]?.includes(status)) throw bad(`An activity that is ${a.status} cannot become ${status}.`);
    if (a.status === "archived" && c.who !== "admin") throw new HttpError(403, "FORBIDDEN", "Only the admin can restore an archived activity.");
    const { error } = await db.from("activities").update({ status }).eq("id", id);
    if (error) throw dbErr(error);
    if (a.status === "draft" && status === "published" && (!a.start_at || new Date(a.start_at) <= new Date())) {
      const { data: lk } = await db.from("activity_classes").select("class_id").eq("activity_id", id);
      for (const l of lk ?? []) await notifyStudents(l.class_id, "activity", a.title, null, id);
    }
    return { ok: true };
  },
  // how many students of the class(es) of this activity have / have not submitted
  async activity_progress(c) {
    need(c, ...STAFF);
    const p = await progressFor(c, uuid(c.b.activity_id));
    return {
      activity: p.a, total: p.total, submitted: p.submitted, late: p.late,
      pending: p.pending.slice(0, 300).map((x: any) => ({ id: x.id, student_name: x.student_name, roll_number: x.roll_number })),
    };
  },
  // reminder to every student who has not submitted yet
  async notify_pending(c) {
    need(c, ...STAFF);
    await limit(`np:${c.user.id}`, 20, 3600);
    const p = await progressFor(c, uuid(c.b.activity_id));
    if (p.a.status !== "published") throw bad("Reminders can only be sent for a live activity.");
    let n = 0;
    for (const cid of p.cids) {
      n += await notifyStudents(cid, "reminder", p.a.title, null, p.a.id,
        p.pending.filter((x: any) => x.class_id === cid).map((x: any) => x.id as string));
    }
    return { ok: true, notified: n };
  },
  async push_key(c) {
    need(c, "student", "teacher", "admin");
    return { key: (await initPush()) ? VAPID_PUBLIC : null };
  },
  async push_subscribe(c) {
    need(c, "student", "teacher", "admin");
    const e = String(c.b.endpoint ?? ""), k = c.b.keys ?? {};
    if (!/^https:\/\//.test(e) || e.length > 1000 || !k.p256dh || !k.auth) throw bad("Invalid subscription.");
    await db.from("push_subs").delete().eq("endpoint", e);
    const row: any = { endpoint: e, p256dh: String(k.p256dh).slice(0, 200), auth: String(k.auth).slice(0, 100), portal: ["student", "teacher", "admin"].includes(String(c.b.portal)) ? String(c.b.portal) : null };
    if (c.who === "student") row.student_id = c.user.id; else row.staff_id = c.user.id;
    const { error } = await db.from("push_subs").insert(row);
    if (error) throw dbErr(error);
    return { ok: true };
  },
  async push_unsubscribe(c) {
    need(c, "student", "teacher", "admin");
    const e = String(c.b.endpoint ?? "");
    if (e) await db.from("push_subs").delete().eq("endpoint", e).eq(c.who === "student" ? "student_id" : "staff_id", c.user.id);
    return { ok: true };
  },
  async my_notifications(c) {
    need(c, "student", "teacher", "admin");
    const col = c.who === "student" ? "student_id" : "staff_id";
    await db.from("notifications").delete().eq(col, c.user.id).lt("created_at", new Date(Date.now() - 60 * 86400000).toISOString());
    const { data, error } = await db.from("notifications").select("id, kind, title, body, ref_id, created_at, read_at")
      .eq(col, c.user.id).order("created_at", { ascending: false }).limit(40);
    if (error) throw dbErr(error);
    const { count } = await db.from("notifications").select("id", { count: "exact", head: true }).eq(col, c.user.id).is("read_at", null);
    return { notifications: data ?? [], unread: count ?? 0 };
  },
  async notifications_read(c) {
    need(c, "student", "teacher", "admin");
    const col = c.who === "student" ? "student_id" : "staff_id";
    let q = db.from("notifications").update({ read_at: new Date().toISOString() }).eq(col, c.user.id).is("read_at", null);
    if (c.b.all !== true) {
      const ids = (Array.isArray(c.b.ids) ? c.b.ids : []).slice(0, 100).map(uuid);
      if (!ids.length) throw bad("Nothing to mark as read.");
      q = q.in("id", ids);
    }
    const { error } = await q;
    if (error) throw dbErr(error);
    return { ok: true };
  },
  async submissions_list(c) {
    need(c, ...STAFF);
    const ids = await resolveScope(c, c.b);
    let q = inClasses(
      db.from("activity_submissions")
        .select("*, activities(title), students(photo_path, mobile_number, father_name)")
        .order("submitted_at", { ascending: false }).limit(500), ids);
    if (c.b.activity_id) q = q.eq("activity_id", uuid(c.b.activity_id));
    const s = search(c.b.q);
    if (s) q = q.or(orFilter(s, "student_name_snapshot", "e_punjab_id_snapshot", "roll_number_snapshot"));
    const { data, error } = await q;
    if (error) throw dbErr(error);
    const shots = await signMap("activity-submissions", (data ?? []).flatMap((x: any) => [x.screenshot_path, ...(x.extra_paths ?? [])]));
    const ph = await signMap("student-photos", (data ?? []).map((x: any) => x.students?.photo_path));
    return {
      submissions: (data ?? []).map((x: any) => ({
        ...x, activity_title: x.activities?.title ?? "", father_name: x.students?.father_name ?? "",
        mobile_number: x.students?.mobile_number ?? null, screenshot_url: shots[x.screenshot_path] ?? null,
        extra_urls: (x.extra_paths ?? []).map((p: string) => shots[p]).filter(Boolean),
        photo_url: x.students?.photo_path ? ph[x.students.photo_path] ?? null : null,
        activities: undefined, students: undefined,
      })),
    };
  },
  // admin: any school. teacher: only inside their own school (and the new class is given to that teacher)
  async add_class(c) {
    need(c, ...STAFF);
    await limit(`ac:${c.user.id}`, 30, 3600);
    let schoolId: string;
    if (c.who === "admin") schoolId = uuid(c.b.school_id);
    else {
      if (!c.user.school_id) throw new HttpError(403, "FORBIDDEN", "Your account has no school.");
      schoolId = c.user.school_id;
    }
    await schoolRow(schoolId);
    const { data, error } = await db.from("classes").insert({
      school_id: schoolId, class_name: label(c.b.class_name, 20, "Class"), section: label(c.b.section, 10, "Section"),
    }).select("id").single();
    if (error) throw dbErr(error);
    if (c.who === "teacher" && c.user.role !== "school_admin") {
      const { error: e2 } = await db.from("teacher_classes").insert({ staff_id: c.user.id, class_id: data.id });
      if (e2) throw dbErr(e2);
    }
    if (c.who === "teacher") {
      // v11: admin + school admins hear about every class a teacher adds
      const lbl = `${clip(c.b.class_name, 20)} ${clip(c.b.section, 10)}`.trim();
      const ttl = `New class added: ${lbl}`, bd = `${c.user.name} (${c.user.schools?.name ?? "school"})`;
      await notifyAdmins("class", ttl, bd, data.id);
      try {
        const { data: sas } = await db.from("staff").select("id").eq("role", "school_admin").eq("school_id", schoolId).eq("is_active", true).neq("id", c.user.id);
        const rows = (sas ?? []).map((a: any) => ({ staff_id: a.id, kind: "class", title: ttl, body: bd, ref_id: data.id }));
        if (rows.length) await insertNotes(rows);
      } catch (e) { console.error("sa notify", e); }
    }
    return { ok: true, id: data.id };
  },

  // ---------- admin only ----------
  async schools_overview(c) {
    need(c, "admin");
    const [{ data: schools }, { data: classes }, { data: studs }, { data: staff }] = await Promise.all([
      db.from("schools").select("id, name, is_active, created_at").order("name"),
      db.from("classes").select("id, school_id, class_name, section").order("class_name").order("section"),
      db.from("students").select("class_id").eq("is_active", true),
      db.from("staff").select("school_id").eq("role", "teacher"),
    ]);
    const perClass: Record<string, number> = {};
    for (const s of studs ?? []) perClass[s.class_id] = (perClass[s.class_id] ?? 0) + 1;
    const teachers: Record<string, number> = {};
    for (const s of staff ?? []) if (s.school_id) teachers[s.school_id] = (teachers[s.school_id] ?? 0) + 1;
    return {
      schools: (schools ?? []).map((sc: any) => {
        const cl = (classes ?? []).filter((x: any) => x.school_id === sc.id)
          .map((x: any) => ({ id: x.id, class_name: x.class_name, section: x.section, student_count: perClass[x.id] ?? 0 }));
        return {
          id: sc.id, name: sc.name, is_active: sc.is_active, teacher_count: teachers[sc.id] ?? 0,
          student_count: cl.reduce((n: number, x: any) => n + x.student_count, 0), classes: cl,
        };
      }),
    };
  },
  async add_school(c) {
    need(c, "admin");
    const { data, error } = await db.from("schools").insert({ name: str(c.b.name, 2, 80, "School name") }).select("id").single();
    if (error) throw dbErr(error);
    return { ok: true, id: data.id };
  },
  async update_school(c) {
    need(c, "admin");
    const upd: Record<string, unknown> = {};
    if (c.b.name !== undefined) upd.name = str(c.b.name, 2, 80, "School name");
    if (c.b.is_active !== undefined) upd.is_active = !!c.b.is_active;
    if (!Object.keys(upd).length) throw bad("Nothing to update.");
    const { error } = await db.from("schools").update(upd).eq("id", uuid(c.b.id));
    if (error) throw dbErr(error);
    return { ok: true };
  },
  async bulk_add_students(c) {
    need(c, "admin");
    const rows = c.b.rows;
    if (!Array.isArray(rows) || !rows.length || rows.length > 100) throw bad("Send 1 to 100 rows.");
    const cls = await classRow(uuid(c.b.class_id));
    const hash = await hashPw(DEFAULT_PASSWORD); // hashed once, same default for all
    const results: { row: number; ok: boolean; error?: string }[] = [];
    for (let i = 0; i < rows.length; i++) {
      try {
        const { error } = await db.from("students").insert({
          ...studentFields(rows[i], false), class_id: cls.id, school_id: cls.school_id, password_hash: hash,
          must_change_password: true, created_by: c.user.id,
        });
        if (error) throw dbErr(error);
        results.push({ row: i + 1, ok: true });
      } catch (e) {
        results.push({ row: i + 1, ok: false, error: e instanceof HttpError ? e.message : "Error" });
      }
    }
    return { results, added: results.filter((r) => r.ok).length };
  },
  async update_student(c) {
    need(c, ...STAFF);
    const id = uuid(c.b.id);
    const { data: cur } = await db.from("students").select("id, class_id, school_id, is_active").eq("id", id).maybeSingle();
    // a teacher can edit only students of the classes assigned to that teacher
    if (!cur || !canClass(c, cur.class_id)) throw new HttpError(404, "NOT_FOUND", "Student not found.");
    const upd: Record<string, unknown> = { ...studentFields(c.b) };
    if (c.who === "admin") upd.is_active = c.b.is_active !== false;   // only the admin can switch an account on/off
    if (c.b.class_id && String(c.b.class_id) !== cur.class_id) {
      const cls = await classRow(uuid(c.b.class_id));
      if (!canClass(c, cls.id)) throw new HttpError(403, "FORBIDDEN", "You cannot move a student to that class.");
      upd.class_id = cls.id;
      upd.school_id = cls.school_id;
    }
    const { error } = await db.from("students").update(upd).eq("id", id);
    if (error) throw dbErr(error);
    return { ok: true };
  },
  async reset_student_password(c) {
    need(c, ...STAFF);
    const id = uuid(c.b.id);
    const { data: cur } = await db.from("students").select("class_id").eq("id", id).maybeSingle();
    if (!cur || !canClass(c, cur.class_id)) throw new HttpError(404, "NOT_FOUND", "Student not found.");
    const { error } = await db.from("students")
      .update({ password_hash: await hashPw(DEFAULT_PASSWORD), must_change_password: true }).eq("id", id);
    if (error) throw dbErr(error);
    return { ok: true };
  },
  async list_staff(c) {
    need(c, "admin");
    let q = db.from("staff")
      .select("id, name, username, role, gender, is_active, school_id, created_at, schools(name), teacher_classes(class_id, classes(class_name, section))")
      .order("created_at");
    if (c.b.school_id) q = q.eq("school_id", uuid(c.b.school_id));
    if (c.b.role) q = q.eq("role", ["admin", "school_admin"].includes(String(c.b.role)) ? String(c.b.role) : "teacher");
    const { data } = await q;
    return {
      staff: (data ?? []).map((s: any) => ({
        id: s.id, name: s.name, username: s.username, role: s.role, gender: s.gender ?? null, is_active: s.is_active,
        school_id: s.school_id, school_name: s.schools?.name ?? null,
        class_ids: (s.teacher_classes ?? []).map((x: any) => x.class_id),
        classes: (s.teacher_classes ?? []).map((x: any) => ({ id: x.class_id, class_name: x.classes?.class_name ?? "", section: x.classes?.section ?? "" })),
      })),
    };
  },
  async add_staff(c) {
    need(c, "admin");
    const role = String(c.b.role);
    if (!["teacher", "admin", "school_admin"].includes(role)) throw bad("Invalid role.");
    let school_id: string | null = null;
    let classIds: string[] = [];
    if (role === "teacher" || role === "school_admin") {
      school_id = uuid(c.b.school_id);
      await schoolRow(school_id);
      if (role === "teacher") classIds = await validClassIds(school_id, c.b.class_ids);
    }
    const { data, error } = await db.from("staff").insert({
      name: str(c.b.name, 2, 80, "Name"), username: username(c.b.username), role, school_id, gender: gender(c.b.gender),
      password_hash: await hashPw(pw(c.b.password)),
    }).select("id").single();
    if (error) throw dbErr(error);
    if (classIds.length) {
      const { error: e2 } = await db.from("teacher_classes").insert(classIds.map((class_id) => ({ staff_id: data.id, class_id })));
      if (e2) throw dbErr(e2);
    }
    return { ok: true };
  },
  async update_staff(c) {
    need(c, "admin");
    const id = uuid(c.b.id);
    const { error } = await db.from("staff").update({ name: str(c.b.name, 2, 80, "Name"), gender: gender(c.b.gender) }).eq("id", id);
    if (error) throw dbErr(error);
    return { ok: true };
  },

  // ---------- Help & Support (students + teachers -> admin) ----------
  async create_ticket(c) {
    need(c, "student", "teacher");
    await limit(`tk:${c.user.id}`, 10, 3600);
    const category = String(c.b.category ?? "");
    if (!CATEGORIES.includes(category)) throw bad("Please choose a category.");
    const isS = c.who === "student";
    const files: unknown[] = []; // v11: file sharing in Help & Support is disabled
    const { data, error } = await db.from("tickets").insert({
      user_role: c.who, student_id: isS ? c.user.id : null, staff_id: isS ? null : c.user.id,
      school_id: c.user.school_id ?? null, category,
      subject: str(c.b.subject, 3, 150, "Subject"), description: str(c.b.description, 5, 4000, "Description"),
    }).select("id, ticket_no").single();
    if (error) throw dbErr(error);
    await db.from("ticket_messages").insert({
      ticket_id: data.id, sender_role: c.who, sender_name: isS ? c.user.student_name : c.user.name, body: String(c.b.description).trim(), attachments: files,
    });
    await notifyAdmins("ticket", `New request #${data.ticket_no}: ${clip(c.b.subject, 80)}`, `${isS ? c.user.student_name : c.user.name} (${c.who})`, data.id);
    return { ok: true, id: data.id, ticket_no: data.ticket_no };
  },
  async my_tickets(c) {
    need(c, "student", "teacher");
    const col = c.who === "student" ? "student_id" : "staff_id";
    const { data } = await db.from("tickets").select("id, ticket_no, subject, category, status, created_at, updated_at")
      .eq(col, c.user.id).order("updated_at", { ascending: false }).limit(100);
    return { tickets: data ?? [] };
  },
  async tickets_list(c) {
    need(c, "admin");
    let q = db.from("tickets").select("id, ticket_no, user_role, school_id, subject, category, status, created_at, updated_at, schools(name), students(student_name, roll_number), staff(name)")
      .order("updated_at", { ascending: false }).limit(300);
    if (c.b.school_id) q = q.eq("school_id", uuid(c.b.school_id));
    if (c.b.user_role) q = q.eq("user_role", String(c.b.user_role) === "teacher" ? "teacher" : "student");
    if (c.b.status) { if (!TSTATUS.includes(String(c.b.status))) throw bad("Invalid status."); q = q.eq("status", String(c.b.status)); }
    const { data, error } = await q;
    if (error) throw dbErr(error);
    return {
      tickets: (data ?? []).map((t: any) => ({
        id: t.id, ticket_no: t.ticket_no, user_role: t.user_role, school_id: t.school_id, school_name: t.schools?.name ?? "",
        user_name: t.user_role === "student" ? t.students?.student_name ?? "" : t.staff?.name ?? "",
        subject: t.subject, category: t.category, status: t.status, created_at: t.created_at, updated_at: t.updated_at,
      })),
    };
  },
  async ticket_get(c) {
    need(c, "student", "teacher", "admin");
    const { data: t } = await db.from("tickets").select("*, schools(name), students(student_name), staff(name)").eq("id", uuid(c.b.id)).maybeSingle();
    if (!t) throw new HttpError(404, "NOT_FOUND", "Request not found.");
    if (c.who === "student" && t.student_id !== c.user.id) throw new HttpError(404, "NOT_FOUND", "Request not found.");
    if (c.who === "teacher" && t.staff_id !== c.user.id) throw new HttpError(404, "NOT_FOUND", "Request not found.");
    const { data: msgs } = await db.from("ticket_messages").select("id, sender_role, sender_name, body, attachments, created_at").eq("ticket_id", t.id).order("created_at");
    return {
      ticket: {
        id: t.id, ticket_no: t.ticket_no, user_role: t.user_role, subject: t.subject, category: t.category, status: t.status,
        school_name: t.schools?.name ?? "", user_name: t.user_role === "student" ? t.students?.student_name ?? "" : t.staff?.name ?? "",
        created_at: t.created_at, updated_at: t.updated_at,
      },
      messages: await msgsOut(msgs ?? []),
    };
  },
  async ticket_reply(c) {
    need(c, "student", "teacher", "admin");
    await limit(`tr:${c.user.id}`, 60, 3600);
    const { data: t } = await db.from("tickets").select("id, status, student_id, staff_id").eq("id", uuid(c.b.id)).maybeSingle();
    if (!t) throw new HttpError(404, "NOT_FOUND", "Request not found.");
    if (c.who === "student" && t.student_id !== c.user.id) throw new HttpError(404, "NOT_FOUND", "Request not found.");
    if (c.who === "teacher" && t.staff_id !== c.user.id) throw new HttpError(404, "NOT_FOUND", "Request not found.");
    if (t.status === "closed" && c.who !== "admin") throw bad("This request is closed.");
    const name = c.who === "student" ? c.user.student_name : c.user.name;
    const files: unknown[] = []; // v11: file sharing in Help & Support is disabled
    const { error } = await db.from("ticket_messages").insert({ ticket_id: t.id, sender_role: c.who, sender_name: name, body: str(c.b.body, 1, 4000, "Message"), attachments: files });
    if (error) throw dbErr(error);
    // status follows the conversation
    let next: string | null = null;
    if (c.who === "admin" && t.status === "open") next = "in_progress";
    if (c.who !== "admin" && t.status === "resolved") next = "open";
    if (next) await db.from("tickets").update({ status: next }).eq("id", t.id);
    else await db.from("tickets").update({ updated_at: new Date().toISOString() }).eq("id", t.id);
    return { ok: true };
  },
  async ticket_set_status(c) {
    need(c, "admin");
    const status = String(c.b.status ?? "");
    if (!TSTATUS.includes(status)) throw bad("Invalid status.");
    const { error } = await db.from("tickets").update({ status }).eq("id", uuid(c.b.id));
    if (error) throw dbErr(error);
    return { ok: true };
  },
  // ---------- student photos set by admin / teacher ----------
  async set_student_photo(c) {
    need(c, ...STAFF);
    const { data: st } = await db.from("students").select("id, class_id, photo_path").eq("id", uuid(c.b.id)).maybeSingle();
    if (!st || !canClass(c, st.class_id)) throw new HttpError(404, "NOT_FOUND", "Student not found.");
    let path: string | null = null;
    if (c.b.photo_path) path = await ownFile("student-photos", c.b.photo_path, c.user.id);
    else if (c.b.remove !== true) throw bad("Choose a photo.");
    const { error } = await db.from("students").update({ photo_path: path }).eq("id", st.id);
    if (error) throw dbErr(error);
    if (st.photo_path && st.photo_path !== path) await dropFile("student-photos", st.photo_path);
    const m = await signMap("student-photos", [path]);
    return { ok: true, photo_url: path ? m[path] ?? null : null };
  },

  // ---------- activity doubts / questions ----------
  async create_doubt(c) {
    need(c, "student");
    await limit(`db:${c.user.id}`, 15, 3600);
    const id = uuid(c.b.activity_id);
    const { data: link } = await db.from("activity_classes").select("activity_id").eq("activity_id", id).eq("class_id", c.user.class_id).maybeSingle();
    if (!link) throw new HttpError(404, "NOT_FOUND", "Activity not found.");
    const { data: a } = await db.from("activities").select("id, created_by, status, start_at").eq("id", id).maybeSingle();
    if (!a || a.status === "draft" || a.status === "archived" || (a.start_at && new Date(a.start_at) > new Date())) throw new HttpError(404, "NOT_FOUND", "Activity not found.");
    const description = str(c.b.description, 5, 4000, "Your question");
    const files = await attachPaths(c.b.attachment_paths, c.user.id);
    let teacher_id: string | null = null;
    if (a.created_by) {
      const { data: tc } = await db.from("teacher_classes").select("staff_id").eq("staff_id", a.created_by).eq("class_id", c.user.class_id).maybeSingle();
      if (tc) teacher_id = a.created_by;
    }
    const { data, error } = await db.from("doubts").insert({
      activity_id: id, student_id: c.user.id, teacher_id, school_id: c.user.school_id, class_id: c.user.class_id, description,
    }).select("id").single();
    if (error) throw dbErr(error);
    const { error: e2 } = await db.from("doubt_messages").insert({ doubt_id: data.id, sender_role: "student", sender_name: c.user.student_name, body: description, attachments: files });
    if (e2) throw dbErr(e2);
    await notifyTeachers(c.user.class_id, "doubt", c.user.student_name, description, data.id);
    return { ok: true, id: data.id };
  },
  async my_doubts(c) {
    need(c, "student");
    let q = db.from("doubts").select("id, status, description, created_at, updated_at, activity_id, activities(title)")
      .eq("student_id", c.user.id).order("updated_at", { ascending: false }).limit(100);
    if (c.b.activity_id) q = q.eq("activity_id", uuid(c.b.activity_id));
    const { data } = await q;
    return { doubts: (data ?? []).map((d: any) => ({ ...d, activities: undefined, activity_title: d.activities?.title ?? "" })) };
  },
  async doubts_list(c) {
    need(c, ...STAFF);
    const ids = await resolveScope(c, c.b);
    let q = inClasses(
      db.from("doubts").select("id, status, description, created_at, updated_at, activity_id, student_id, class_id, activities(title), students(student_name, roll_number), classes(class_name, section)")
        .order("updated_at", { ascending: false }).limit(300), ids);
    if (c.b.activity_id) q = q.eq("activity_id", uuid(c.b.activity_id));
    if (c.b.student_id) q = q.eq("student_id", uuid(c.b.student_id));
    if (c.b.status) { if (!["open", "answered", "resolved"].includes(String(c.b.status))) throw bad("Invalid status."); q = q.eq("status", String(c.b.status)); }
    const { data, error } = await q;
    if (error) throw dbErr(error);
    return {
      doubts: (data ?? []).map((d: any) => ({
        id: d.id, status: d.status, description: d.description, created_at: d.created_at, updated_at: d.updated_at,
        activity_id: d.activity_id, activity_title: d.activities?.title ?? "", student_id: d.student_id,
        student_name: d.students?.student_name ?? "", roll_number: d.students?.roll_number ?? null,
        class_id: d.class_id, class_label: `${d.classes?.class_name ?? ""} ${d.classes?.section ?? ""}`.trim(),
      })),
    };
  },
  async doubt_get(c) {
    need(c, "student", ...STAFF);
    const d = await loadDoubt(c, uuid(c.b.id));
    const { data: msgs } = await db.from("doubt_messages").select("id, sender_role, sender_name, body, attachments, created_at").eq("doubt_id", d.id).order("created_at");
    return {
      doubt: {
        id: d.id, status: d.status, activity_title: d.activities?.title ?? "", student_name: d.students?.student_name ?? "",
        class_label: `${d.classes?.class_name ?? ""} ${d.classes?.section ?? ""}`.trim(), created_at: d.created_at, updated_at: d.updated_at,
      },
      messages: await msgsOut(msgs ?? []),
    };
  },
  async doubt_reply(c) {
    need(c, "student", ...STAFF);
    await limit(`dr:${c.user.id}`, 60, 3600);
    const d = await loadDoubt(c, uuid(c.b.id));
    const body = str(c.b.body, 1, 4000, "Message");
    const files = await attachPaths(c.b.attachment_paths, c.user.id);
    const name = c.who === "student" ? c.user.student_name : c.user.name;
    const { error } = await db.from("doubt_messages").insert({ doubt_id: d.id, sender_role: c.who, sender_name: name, body, attachments: files });
    if (error) throw dbErr(error);
    const upd: Record<string, unknown> = { status: c.who === "student" ? "open" : "answered" };
    if (c.who === "teacher" && !d.teacher_id) upd.teacher_id = c.user.id;
    await db.from("doubts").update(upd).eq("id", d.id);
    return { ok: true };
  },
  async doubt_set_status(c) {
    need(c, ...STAFF);
    const d = await loadDoubt(c, uuid(c.b.id));
    const status = String(c.b.status ?? "");
    if (!["open", "answered", "resolved"].includes(status)) throw bad("Invalid status.");
    const { error } = await db.from("doubts").update({ status }).eq("id", d.id);
    if (error) throw dbErr(error);
    return { ok: true };
  },

  // ---------- CSV import with safe student matching ----------
  async csv_preview(c) {
    need(c, ...STAFF);
    const cls = await classRow(uuid(c.b.class_id));
    if (!canClass(c, cls.id)) throw new HttpError(403, "FORBIDDEN", "You cannot import into this class.");
    const { high, review } = csvCfg(c.b);
    const rows = await planImport(cls, c.b.rows, high, review);
    const count = (st: string) => rows.filter((r) => r.status === st).length;
    return { high, review, rows, counts: { total: rows.length, new: count("new"), update: count("update"), review: count("review"), unchanged: count("unchanged"), error: count("error") } };
  },
  async csv_import(c) {
    need(c, ...STAFF);
    await limit(`csv:${c.user.id}`, 20, 3600);
    const cls = await classRow(uuid(c.b.class_id));
    if (!canClass(c, cls.id)) throw new HttpError(403, "FORBIDDEN", "You cannot import into this class.");
    const { high, review } = csvCfg(c.b);
    const plan = await planImport(cls, c.b.rows, high, review);   // always re-checked on the server
    const dec: Record<string, string> = typeof c.b.decisions === "object" && c.b.decisions ? c.b.decisions : {};
    const { data: batch, error: be } = await db.from("import_batches").insert({ created_by: c.user.id, school_id: cls.school_id, class_id: cls.id, total_rows: plan.length }).select("id").single();
    if (be) throw dbErr(be);
    const hash = await hashPw(DEFAULT_PASSWORD);
    const log: any[] = [];
    const results: any[] = [];
    let added = 0, updated = 0, skipped = 0, dup = 0, failed = 0;
    const done = (p: any, action: string, extra: Record<string, unknown> = {}) => {
      log.push({ batch_id: batch.id, row_no: p.row, action, student_id: extra.student_id ?? p.match?.id ?? null, confidence: p.confidence, old_values: extra.old ?? null, new_values: extra.new ?? null, error: extra.error ?? null });
      results.push({ row: p.row, name: p.data?.student_name ?? "", action, confidence: p.confidence, error: extra.error ?? null, reason: p.reason });
    };
    for (const p of plan) {
      const choice = String(dec[String(p.row)] ?? (p.status === "review" ? "skip" : p.recommended));
      if (p.status === "error") { failed++; done(p, "failed", { error: p.reason }); continue; }
      if (p.status === "unchanged") { skipped++; dup++; done(p, "duplicate_prevented", { error: "Already up to date" }); continue; }
      const wantsUpdate = (p.status === "update" && choice !== "skip") || (p.status === "review" && choice === "update");
      const wantsCreate = (p.status === "new" && choice !== "skip") || (p.status === "review" && choice === "create");
      if (wantsUpdate) {
        const upd: Record<string, unknown> = {}, old: Record<string, unknown> = {};
        for (const ch of p.changes) { upd[ch.field] = ch.to; old[ch.field] = ch.from; }
        if (!Object.keys(upd).length) { skipped++; dup++; done(p, "duplicate_prevented", { error: "Nothing to change" }); continue; }
        const { error } = await db.from("students").update(upd).eq("id", p.match.id).eq("school_id", cls.school_id);
        if (error) { failed++; done(p, "failed", { error: dbErr(error).message }); continue; }
        updated++; dup++; done(p, "updated", { old, new: upd });
      } else if (wantsCreate) {
        const miss = missingForNew(p.data);
        if (miss.length) { failed++; done(p, "failed", { error: `A new student needs: ${miss.join(", ")}.` }); continue; }
        if (p.match && p.match.e_punjab_id && p.data.e_punjab_id.toLowerCase() === String(p.match.e_punjab_id).toLowerCase()) { failed++; done(p, "failed", { error: "e-Punjab ID already exists." }); continue; }
        const { data, error } = await db.from("students").insert({ ...p.data, class_id: cls.id, school_id: cls.school_id, password_hash: hash, must_change_password: true, created_by: c.user.id }).select("id").single();
        if (error) { failed++; done(p, "failed", { error: dbErr(error).message }); continue; }
        added++; done(p, "created", { student_id: data.id, new: p.data });
      } else {
        skipped++; if (p.match) dup++;
        done(p, p.match ? "duplicate_prevented" : "skipped", { error: p.match ? "Skipped by you (possible duplicate kept untouched)" : "Skipped by you" });
      }
    }
    if (log.length) await db.from("import_log").insert(log);
    await db.from("import_batches").update({ added, updated, skipped, duplicates_prevented: dup, failed }).eq("id", batch.id);
    return { batch_id: batch.id, summary: { total: plan.length, added, updated, skipped, duplicates_prevented: dup, failed }, results };
  },
  async csv_history(c) {
    need(c, ...STAFF);
    let q = db.from("import_batches").select("id, created_at, total_rows, added, updated, skipped, failed, rolled_back_at, class_id, classes(class_name, section)").order("created_at", { ascending: false }).limit(20);
    if (c.who !== "admin") q = inClasses(q.eq("created_by", c.user.id), c.classIds);
    const { data } = await q;
    return { batches: (data ?? []).map((b: any) => ({ ...b, classes: undefined, class_label: `${b.classes?.class_name ?? ""} ${b.classes?.section ?? ""}`.trim() })) };
  },
  // undo an import: restores old values of updated students, and DEACTIVATES (never deletes) the students it created
  async csv_rollback(c) {
    need(c, ...STAFF);
    const { data: b } = await db.from("import_batches").select("*").eq("id", uuid(c.b.batch_id)).maybeSingle();
    if (!b || !canClass(c, b.class_id) || (c.who !== "admin" && b.created_by !== c.user.id)) throw new HttpError(404, "NOT_FOUND", "Import not found.");
    if (b.rolled_back_at) throw bad("This import was already undone.");
    const { data: logs } = await db.from("import_log").select("*").eq("batch_id", b.id).in("action", ["created", "updated"]).order("row_no", { ascending: false });
    let restored = 0, deactivated = 0;
    for (const l of logs ?? []) {
      if (!l.student_id) continue;
      if (l.action === "updated" && l.old_values) {
        const { error } = await db.from("students").update(l.old_values).eq("id", l.student_id).eq("school_id", b.school_id);
        if (!error) restored++;
      } else if (l.action === "created") {
        const { error } = await db.from("students").update({ is_active: false }).eq("id", l.student_id).eq("school_id", b.school_id);
        if (!error) deactivated++;
      }
    }
    await db.from("import_batches").update({ rolled_back_at: new Date().toISOString() }).eq("id", b.id);
    return { ok: true, restored, deactivated };
  },
  async set_teacher_access(c) {
    need(c, "admin");
    const id = uuid(c.b.id);
    const { data: st } = await db.from("staff").select("id, role").eq("id", id).maybeSingle();
    if (!st || st.role !== "teacher") throw bad("This account is not a teacher.");
    const school_id = uuid(c.b.school_id);
    await schoolRow(school_id);
    const classIds = await validClassIds(school_id, c.b.class_ids);
    const { error } = await db.from("staff").update({ school_id }).eq("id", id);
    if (error) throw dbErr(error);
    await db.from("teacher_classes").delete().eq("staff_id", id);
    if (classIds.length) {
      const { error: e2 } = await db.from("teacher_classes").insert(classIds.map((class_id) => ({ staff_id: id, class_id })));
      if (e2) throw dbErr(e2);
    }
    return { ok: true };
  },
  async set_staff_active(c) {
    need(c, "admin");
    const id = uuid(c.b.id);
    if (id === c.user.id) throw bad("You cannot deactivate yourself.");
    const { error } = await db.from("staff").update({ is_active: !!c.b.is_active }).eq("id", id);
    if (error) throw dbErr(error);
    return { ok: true };
  },
  async reset_staff_password(c) {
    need(c, "admin");
    const { error } = await db.from("staff").update({ password_hash: await hashPw(pw(c.b.new_password)) }).eq("id", uuid(c.b.id));
    if (error) throw dbErr(error);
    return { ok: true };
  },
  // ---------- v5: class notices (teacher/admin -> students of a class) ----------
  async notice_create(c) {
    need(c, ...STAFF);
    await limit(`nc:${c.user.id}`, 30, 3600);
    const title = str(c.b.title, 3, 150, "Title"), body = str(c.b.body, 3, 4000, "Notice");
    const raw = Array.isArray(c.b.class_ids) ? [...new Set(c.b.class_ids.map(uuid))] : [];
    if (!raw.length || raw.length > 60) throw bad("Pick at least one class.");
    const rows: any[] = [];
    for (const id of raw) {
      if (!canClass(c, id)) throw new HttpError(403, "FORBIDDEN", "You cannot post to this class.");
      const cls = await classRow(id);
      rows.push({ school_id: cls.school_id, class_id: cls.id, created_by: c.user.id, author_name: c.user.name, title, body });
    }
    const { error } = await db.from("notices").insert(rows);
    if (error) throw dbErr(error);
    for (const r of rows) { await notifyStudents(r.class_id, "notice", title, body, null); await notifyTeachers(r.class_id, "notice", title, body, null, c.user.id); }
    return { ok: true, count: rows.length };
  },
  async notices_list(c) {
    need(c, "student", ...STAFF);
    let q = db.from("notices").select("id, class_id, created_by, author_name, title, body, created_at, classes(class_name, section)")
      .order("created_at", { ascending: false }).limit(100);
    if (c.who === "student") q = q.eq("class_id", c.user.class_id);
    else q = inClasses(q, await resolveScope(c, c.b));
    const { data, error } = await q;
    if (error) throw dbErr(error);
    return {
      notices: (data ?? []).map((n: any) => ({
        id: n.id, title: n.title, body: n.body, author_name: n.author_name, created_at: n.created_at, class_id: n.class_id,
        class_label: `${n.classes?.class_name ?? ""} ${n.classes?.section ?? ""}`.trim(),
        can_delete: c.who === "admin" || (c.who === "teacher" && n.created_by === c.user.id),
      })),
    };
  },
  async notice_delete(c) {
    need(c, ...STAFF);
    const { data: n } = await db.from("notices").select("id, class_id, created_by").eq("id", uuid(c.b.id)).maybeSingle();
    if (!n || !canClass(c, n.class_id) || (c.who !== "admin" && n.created_by !== c.user.id)) throw new HttpError(404, "NOT_FOUND", "Notice not found.");
    const { error } = await db.from("notices").delete().eq("id", n.id);
    if (error) throw dbErr(error);
    return { ok: true };
  },

  // ---------- v5: admin tools (every one of these needs the admin's own password again) ----------
  // ---------- v11: privacy policy + terms ----------
  async legal_get(c) {
    need(c, "student", "teacher");
    const docs = await legalDocsFor(c);
    const col = c.who === "student" ? "student_id" : "staff_id";
    const { data: acc } = docs.length ? await db.from("legal_accept").select("doc_id, version").eq(col, c.user.id).in("doc_id", docs.map((d: any) => d.id)) : { data: [] as any[] };
    const done = new Set((acc ?? []).map((a: any) => `${a.doc_id}:${a.version}`));
    const pending = docs.filter((d: any) => !done.has(`${d.id}:${d.version}`)).map((d: any) => d.id);
    return { docs, pending };
  },
  async legal_accept(c) {
    need(c, "student", "teacher");
    await limit(`la:${c.user.id}`, 30, 3600);
    const docs = await legalDocsFor(c);
    const col = c.who === "student" ? "student_id" : "staff_id";
    const rows = docs.map((d: any) => ({ doc_id: d.id, [col]: c.user.id, version: d.version }));
    if (rows.length) {
      const { error } = await db.from("legal_accept").upsert(rows, { onConflict: c.who === "student" ? "doc_id,student_id,version" : "doc_id,staff_id,version", ignoreDuplicates: true });
      if (error) {
        for (const r of rows) await db.from("legal_accept").insert(r).then(() => null, () => null);
      }
    }
    return { ok: true, accepted: rows.length };
  },
  async legal_list(c) {
    need(c, "admin");
    const { data, error } = await db.from("legal_docs").select("id, kind, audience, class_id, title, body, version, updated_at, classes(class_name, section, schools(name))").order("audience").order("kind");
    if (error) throw dbErr(error);
    return { docs: (data ?? []).map((d: any) => ({ ...d, class_label: d.classes ? `${d.classes.schools?.name ?? ""} · ${d.classes.class_name} ${d.classes.section}` : null, classes: undefined })) };
  },
  async legal_save(c) {
    need(c, "admin");
    const kind = String(c.b.kind), audience = String(c.b.audience);
    if (!["privacy", "terms"].includes(kind)) throw bad("Invalid type.");
    if (!["student", "teacher"].includes(audience)) throw bad("Invalid audience.");
    const class_id = audience === "student" && c.b.class_id ? uuid(c.b.class_id) : null;
    if (class_id) await classRow(class_id);
    const title = str(c.b.title, 2, 150, "Title"), body = str(c.b.body, 10, 60000, "Text");
    let q = db.from("legal_docs").select("id, title, body, version").eq("kind", kind).eq("audience", audience);
    q = class_id ? q.eq("class_id", class_id) : q.is("class_id", null);
    const { data: old } = await q.maybeSingle();
    let version = 1;
    if (old) {
      const changed = old.body !== body || old.title !== title;
      version = old.version + (changed ? 1 : 0);
      const { error } = await db.from("legal_docs").update({ title, body, version, updated_at: new Date().toISOString(), updated_by: c.user.id }).eq("id", old.id);
      if (error) throw dbErr(error);
      if (!changed) return { ok: true, version, changed: false };
    } else {
      const { error } = await db.from("legal_docs").insert({ kind, audience, class_id, title, body, version, updated_by: c.user.id });
      if (error) throw dbErr(error);
    }
    // everyone affected has to accept again -> tell them
    const ttl = kind === "terms" ? "Terms and Conditions updated" : "Privacy Policy updated";
    try {
      if (audience === "teacher") {
        const { data: st } = await db.from("staff").select("id").in("role", ["teacher", "school_admin"]).eq("is_active", true);
        const rows = (st ?? []).map((x: any) => ({ staff_id: x.id, kind: "legal", title: ttl, body: "Please open ThinkDesk and accept.", ref_id: null }));
        for (let i = 0; i < rows.length; i += 500) await insertNotes(rows.slice(i, i + 500));
      } else {
        let cids: string[] = [];
        if (class_id) cids = [class_id];
        else { const { data: cl } = await db.from("classes").select("id"); cids = (cl ?? []).map((x: any) => x.id); }
        for (const cid of cids) await notifyStudents(cid, "legal", ttl, "Please open ThinkDesk and accept.", null);
      }
    } catch (e) { console.error("legal notify", e); }
    return { ok: true, version, changed: true };
  },
  async legal_delete(c) {
    need(c, "admin");
    await adminPw(c);
    const { error } = await db.from("legal_docs").delete().eq("id", uuid(c.b.id));
    if (error) throw dbErr(error);
    return { ok: true };
  },

  async admin_delete(c) {
    need(c, "admin");
    await adminPw(c);
    const kind = String(c.b.kind ?? "");
    if (!["school", "class", "teacher", "student", "activity", "submission", "leave", "doubt", "ticket", "notice"].includes(kind)) throw bad("Invalid type.");
    const ids = (Array.isArray(c.b.ids) ? c.b.ids : [c.b.id]).map(uuid);
    if (!ids.length || ids.length > 200) throw bad("Choose 1 to 200 items.");
    if (kind === "teacher" && ids.includes(c.user.id)) throw bad("You cannot delete yourself.");
    const { data, error } = await db.rpc("admin_delete", { p_kind: kind, p_ids: ids });
    if (error) throw dbErr(error);
    const files = await purgeFiles(data as Record<string, string[]>);
    return { ok: true, deleted: ids.length, files_removed: files };
  },
  async activity_monitor(c) {
    need(c, "admin");
    const now = Date.now(), iso = (min: number) => new Date(now - min * 60000).toISOString();
    const n = async (t: string, f: (q: any) => any) => (await f(db.from(t).select("id", { count: "exact", head: true }))).count ?? 0;
    const [stuTotal, teaTotal, stuNow, teaNow, stuDay, teaDay, loginsDay, loginsWeek] = await Promise.all([
      n("students", (q) => q.eq("is_active", true)), n("staff", (q) => q.eq("is_active", true).eq("role", "teacher")),
      n("students", (q) => q.gt("last_seen_at", iso(5))), n("staff", (q) => q.eq("role", "teacher").gt("last_seen_at", iso(5))),
      n("students", (q) => q.gt("last_seen_at", iso(1440))), n("staff", (q) => q.eq("role", "teacher").gt("last_seen_at", iso(1440))),
      n("login_events", (q) => q.gt("created_at", iso(1440))), n("login_events", (q) => q.gt("created_at", iso(10080))),
    ]);
    const { data: ons } = await db.from("students").select("student_name, last_seen_at, classes(class_name, section, schools(name))").gt("last_seen_at", iso(5)).order("last_seen_at", { ascending: false }).limit(60);
    const { data: ont } = await db.from("staff").select("name, role, last_seen_at, schools(name)").gt("last_seen_at", iso(5)).order("last_seen_at", { ascending: false }).limit(30);
    const { data: ev } = await db.from("login_events").select("id, user_role, user_name, school_name, class_label, created_at").order("created_at", { ascending: false }).limit(50);
    return {
      totals: { students: stuTotal, teachers: teaTotal },
      online_now: { students: stuNow, teachers: teaNow },
      active_24h: { students: stuDay, teachers: teaDay },
      logins: { day: loginsDay, week: loginsWeek },
      online: [
        ...(ont ?? []).map((x: any) => ({ role: x.role, name: x.name, where: x.schools?.name ?? "", last_seen_at: x.last_seen_at })),
        ...(ons ?? []).map((x: any) => ({ role: "student", name: x.student_name, where: `${x.classes?.schools?.name ?? ""} · ${x.classes?.class_name ?? ""} ${x.classes?.section ?? ""}`.trim(), last_seen_at: x.last_seen_at })),
      ],
      recent: ev ?? [],
    };
  },
  // one backup of everything (no password hashes). The browser turns it into CSV files in a ZIP.
  async export_data(c) {
    need(c, "admin");
    await limit(`ex:${c.user.id}`, 10, 3600);
    const tables: Record<string, string> = {
      schools: "*", classes: "*", staff: "id, name, username, role, gender, school_id, is_active, created_at", teacher_classes: "*",
      students: "id, student_name, father_name, gender, roll_number, dob, mobile_number, e_punjab_id, class_id, school_id, is_active, photo_path, created_at",
      leave_applications: "*", activities: "*", activity_classes: "*", activity_submissions: "*",
      tickets: "*", ticket_messages: "*", doubts: "*", doubt_messages: "*", notices: "*", import_batches: "*", import_log: "*",
    };
    const out: Record<string, any[]> = {};
    for (const [t, cols] of Object.entries(tables)) {
      const rows: any[] = [];
      for (let from = 0; from < 20000; from += 1000) {
        const { data, error } = await db.from(t).select(cols).range(from, from + 999);
        if (error) throw dbErr(error);
        rows.push(...(data ?? []));
        if ((data?.length ?? 0) < 1000) break;
      }
      out[t] = rows;
    }
    return { exported_at: new Date().toISOString(), tables: out };
  },
  // file backup: the browser lists a bucket, asks for signed links in small batches and zips the files itself
  async export_files_list(c) {
    need(c, "admin");
    await limit(`ef:${c.user.id}`, 60, 3600);
    const bucket = String(c.b.bucket ?? "");
    if (!BUCKETS.includes(bucket)) throw bad("Invalid bucket.");
    return { bucket, paths: await listBucket(bucket) };
  },
  async export_files_urls(c) {
    need(c, "admin");
    await limit(`eu:${c.user.id}`, 600, 3600);
    const bucket = String(c.b.bucket ?? "");
    if (!BUCKETS.includes(bucket)) throw bad("Invalid bucket.");
    const paths = Array.isArray(c.b.paths) ? c.b.paths.map(String).slice(0, 50) : [];
    if (!paths.length) return { files: [] };
    const { data, error } = await db.storage.from(bucket).createSignedUrls(paths, 3600);
    if (error) throw dbErr(error);
    return { files: (data ?? []).filter((x: any) => x.signedUrl).map((x: any) => ({ path: x.path, url: x.signedUrl })) };
  },
  // FULL RESTART: needs the admin password + the SETUP_KEY secret + the word RESET. Removes everything, including this admin.
  async factory_reset(c) {
    need(c, "admin");
    await limit(`fr:${c.user.id}`, 5, 3600);
    await adminPw(c);
    if (!SETUP_KEY || c.b.setup_key !== SETUP_KEY) throw new HttpError(403, "FORBIDDEN", "Invalid setup key.");
    if (c.b.confirm !== "RESET") throw bad("Type RESET to confirm.");
    for (const bucket of [...new Set(Object.values(KINDS).map((k) => k.bucket))]) await emptyBucket(bucket);
    const { error } = await db.rpc("admin_wipe_all");
    if (error) throw dbErr(error);
    return { ok: true };
  },
};

// --------------------------------------------------------------- server
Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  const allow = ALLOWED.includes("*") ? "*" : ALLOWED.includes(origin) ? origin : ALLOWED[0];
  const cors = {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Headers": "content-type, x-session, apikey, authorization",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  const send = (d: unknown, s = 200) =>
    new Response(JSON.stringify(d), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
  try {
    if (req.method !== "POST") throw new HttpError(405, "METHOD", "POST only.");
    if (SECRET.length < 32) throw new HttpError(500, "CONFIG", "Server is not configured.");
    const b = await req.json().catch(() => null);
    if (!b || typeof b.action !== "string") throw bad("Invalid request.");
    const h = Object.hasOwn(handlers, b.action) ? handlers[b.action] : null;
    if (!h) throw bad("Unknown action.");
    const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
    await limit(`g:${ip}`, 300, 60);
    const a = await authenticate(req);
    const c: Ctx = { who: a?.who ?? null, user: a?.user ?? null, b, ip, classIds: a?.classIds ?? null };
    if (c.who === "student" && c.user.must_change_password && !["me", "change_password"].includes(b.action)) {
      throw new HttpError(403, "MUST_CHANGE_PASSWORD", "Please change your password first.");
    }
    return send(await h(c));
  } catch (e) {
    if (e instanceof HttpError) return send({ error: e.message, code: e.code }, e.status);
    console.error(e);
    return send({ error: "Something went wrong. Please try again.", code: "SERVER" }, 500);
  }
});
