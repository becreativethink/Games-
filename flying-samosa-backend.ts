// =====================================================================
// supabase/functions/api/index.ts  (single secure backend for all roles)
// Deploy:  supabase functions deploy api --no-verify-jwt
// (we use our own signed session tokens, see README)
//
// Secrets to set:  SESSION_SECRET (32+ chars), SETUP_KEY, ALLOWED_ORIGINS
// Optional:        STAFF_SESSION_HOURS (default 24), STUDENT_SESSION_DAYS (default 7)
// =====================================================================
import { createClient } from "npm:@supabase/supabase-js@2";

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
const KINDS: Record<string, { bucket: string; types: string[]; max: number; who: "student" | "staff" }> = {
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
    if (m.includes("roll")) return new HttpError(409, "DUPLICATE", "This roll number already exists.");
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
  if (!Number.isInteger(n) || n < min || n > max) throw bad(`${f} is invalid.`);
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

function studentFields(b: any) {
  return {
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
let classCache: any = null;
async function getClass() {
  if (!classCache) {
    const { data } = await db.from("classes").select("*").order("created_at").limit(1).single();
    classCache = data;
  }
  return classCache;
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

// ---------------------------------------------------------------- auth
interface Ctx { who: Who | null; user: any; b: any; ip: string }
async function authenticate(req: Request) {
  const t = req.headers.get("x-session");
  if (!t) return null;
  const p = await readToken(t);
  if (!p) return null;
  if (p.who === "student") {
    const { data } = await db.from("students").select("*, classes(class_name, section)")
      .eq("id", p.sub).eq("is_active", true).maybeSingle();
    return data && data.password_hash.slice(-10) === p.pv ? { who: "student" as Who, user: data } : null;
  }
  const { data } = await db.from("staff").select("*").eq("id", p.sub).eq("is_active", true).maybeSingle();
  return data && data.role === p.who && data.password_hash.slice(-10) === p.pv ? { who: data.role as Who, user: data } : null;
}
function need(c: Ctx, ...roles: Who[]) {
  if (!c.who) throw new HttpError(401, "UNAUTHENTICATED", "Please log in again.");
  if (!roles.includes(c.who)) throw new HttpError(403, "FORBIDDEN", "You are not allowed to do this.");
}
const STAFF: Who[] = ["teacher", "admin"];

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
  async login_staff({ b, ip }) {
    const u = username(b.username);
    await limit(`lf:${ip}:${u}`, 8, 900);
    await limit(`lfi:${ip}`, 40, 900);
    const { data: s } = await db.from("staff").select("*").eq("username", u).eq("is_active", true).maybeSingle();
    if (!s || !(await verifyPw(String(b.password ?? ""), s.password_hash))) {
      throw new HttpError(401, "INVALID", "Invalid username or password.");
    }
    return {
      token: await makeToken(s.id, s.role, s.password_hash, STAFF_HOURS),
      staff: { id: s.id, name: s.name, username: s.username, role: s.role },
    };
  },
  async login_student({ b, ip }) {
    const roll = int(b.roll_number, 1, 999, "Roll number");
    await limit(`ls:${ip}:${roll}`, 8, 900);
    await limit(`lsi:${ip}`, 40, 900);
    const cls = await getClass();
    const { data: s } = await db.from("students").select("*, classes(class_name, section)")
      .eq("class_id", cls.id).eq("roll_number", roll).eq("is_active", true).maybeSingle();
    const fail = () => new HttpError(401, "INVALID", "Invalid login details.");
    if (!s || !(await verifyPw(String(b.password ?? ""), s.password_hash))) throw fail();
    if (s.must_change_password) {
      // first login: also prove identity with e-Punjab ID + date of birth
      let d = "";
      try { d = date(b.dob, "dob"); } catch { /* ignore */ }
      if (String(b.e_punjab_id ?? "").trim().toLowerCase() !== s.e_punjab_id.toLowerCase() || d !== s.dob) throw fail();
    }
    return { token: await makeToken(s.id, "student", s.password_hash, STUDENT_HOURS), student: await studentOut(s) };
  },

  // ---------- any logged-in user ----------
  async me(c) { need(c, "student"); return { student: await studentOut(c.user) }; },
  async staff_me(c) {
    need(c, ...STAFF);
    return { staff: { id: c.user.id, name: c.user.name, username: c.user.username, role: c.user.role } };
  },
  async change_password(c) {
    need(c, "student", ...STAFF);
    await limit(`cp:${c.user.id}`, 10, 900);
    if (!(await verifyPw(String(c.b.old_password ?? ""), c.user.password_hash))) {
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
    if (k.who === "student" ? c.who !== "student" : c.who === "student") throw new HttpError(403, "FORBIDDEN", "Not allowed.");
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
      .select("*, classes(class_name, section)").single();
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
      student_id: s.id, student_name_snapshot: s.student_name, father_name_snapshot: s.father_name,
      class_snapshot: s.classes.class_name, section_snapshot: s.classes.section,
      roll_number_snapshot: s.roll_number, e_punjab_id_snapshot: s.e_punjab_id,
      subject: str(c.b.subject, 3, 150, "Subject"), leave_start_date: start, leave_end_date: end,
      reason: str(c.b.reason, 5, 2000, "Reason"), attachment_path, attachment_name,
    }).select("id, submitted_at").single();
    if (error) { if (attachment_path) await dropFile("leave-attachments", attachment_path); throw dbErr(error); }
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
    const { data: acts } = await db.from("activities").select("*").in("status", ["published", "closed"])
      .order("created_at", { ascending: false }).limit(100);
    const { data: subs } = await db.from("activity_submissions").select("*").eq("student_id", c.user.id);
    const refs = await signMap("activity-reference-files", (acts ?? []).map((a) => a.reference_file_path));
    const shots = await signMap("activity-submissions", (subs ?? []).map((s) => s.screenshot_path));
    const byAct = new Map((subs ?? []).map((s) => [s.activity_id, s]));
    return {
      activities: (acts ?? []).map((a) => {
        const s = byAct.get(a.id);
        return {
          ...a, created_by: undefined,
          reference_url: a.reference_file_path ? refs[a.reference_file_path] ?? null : null,
          submission: s ? { ...s, screenshot_url: shots[s.screenshot_path] ?? null } : null,
          can_submit: a.status === "published" && (!s || a.allow_resubmit),
        };
      }),
    };
  },
  async submit_activity(c) {
    need(c, "student");
    await limit(`sub:${c.user.id}`, 20, 3600);
    const id = uuid(c.b.activity_id);
    const { data: a } = await db.from("activities").select("*").eq("id", id).eq("status", "published").maybeSingle();
    if (!a) throw new HttpError(404, "NOT_FOUND", "This activity is not open for submissions.");
    const { data: old } = await db.from("activity_submissions").select("*").eq("activity_id", id).eq("student_id", c.user.id).maybeSingle();
    if (old && !a.allow_resubmit) throw new HttpError(409, "DUPLICATE", "You have already submitted this activity.");
    const path = await ownFile("activity-submissions", c.b.screenshot_path, c.user.id);
    const row = {
      screenshot_path: path, description: opt(c.b.description, 1000, "Description"),
      is_late: !!a.deadline && new Date() > new Date(a.deadline), submitted_at: new Date().toISOString(),
    };
    const q = old
      ? db.from("activity_submissions").update(row).eq("id", old.id)
      : db.from("activity_submissions").insert({
          ...row, activity_id: id, student_id: c.user.id, student_name_snapshot: c.user.student_name,
          roll_number_snapshot: c.user.roll_number, e_punjab_id_snapshot: c.user.e_punjab_id,
        });
    const { error } = await q;
    if (error) { await dropFile("activity-submissions", path); throw dbErr(error); }
    if (old) await dropFile("activity-submissions", old.screenshot_path);
    return { ok: true, is_late: row.is_late };
  },

  // ---------- teacher + admin ----------
  async dashboard(c) {
    need(c, ...STAFF);
    const n = async (t: string) => (await db.from(t).select("id", { count: "exact", head: true })).count ?? 0;
    const [students, leaves, activities, submissions] = await Promise.all([
      n("students"), n("leave_applications"), n("activities"), n("activity_submissions"),
    ]);
    return { students, leaves, activities, submissions };
  },
  async students_list(c) {
    need(c, ...STAFF);
    const { data } = await db.from("students").select("*, classes(class_name, section)")
      .order("roll_number").limit(500);
    const m = await signMap("student-photos", (data ?? []).map((s) => s.photo_path));
    return { students: (data ?? []).map((s) => ({ ...strip(s), photo_url: s.photo_path ? m[s.photo_path] ?? null : null })) };
  },
  async add_student(c) {
    need(c, ...STAFF);
    const cls = await getClass();
    const { error } = await db.from("students").insert({
      ...studentFields(c.b), class_id: cls.id, password_hash: await hashPw(DEFAULT_PASSWORD),
      must_change_password: true, created_by: c.user.id,
    });
    if (error) throw dbErr(error);
    return { ok: true };
  },
  async leaves_list(c) {
    need(c, ...STAFF);
    let q = db.from("leave_applications").select("*, students(photo_path, mobile_number)")
      .order("submitted_at", { ascending: false }).limit(300);
    if (c.b.from) q = q.gte("leave_end_date", date(c.b.from, "From date"));
    if (c.b.to) q = q.lte("leave_start_date", date(c.b.to, "To date"));
    const s = search(c.b.q);
    if (s) q = q.or(orFilter(s, "student_name_snapshot", "e_punjab_id_snapshot", "roll_number_snapshot"));
    const { data, error } = await q;
    if (error) throw dbErr(error);
    const att = await signMap("leave-attachments", (data ?? []).map((l) => l.attachment_path));
    const ph = await signMap("student-photos", (data ?? []).map((l) => l.students?.photo_path));
    return {
      leaves: (data ?? []).map((l) => ({
        ...l, mobile_number: l.students?.mobile_number ?? null,
        attachment_url: l.attachment_path ? att[l.attachment_path] ?? null : null,
        photo_url: l.students?.photo_path ? ph[l.students.photo_path] ?? null : null, students: undefined,
      })),
    };
  },
  async activities_list(c) {
    need(c, ...STAFF);
    const { data } = await db.from("activities").select("*").order("created_at", { ascending: false }).limit(200);
    const { data: subs } = await db.from("activity_submissions").select("activity_id");
    const counts: Record<string, number> = {};
    for (const s of subs ?? []) counts[s.activity_id] = (counts[s.activity_id] ?? 0) + 1;
    const refs = await signMap("activity-reference-files", (data ?? []).map((a) => a.reference_file_path));
    return {
      activities: (data ?? []).map((a) => ({
        ...a, submission_count: counts[a.id] ?? 0,
        reference_url: a.reference_file_path ? refs[a.reference_file_path] ?? null : null,
      })),
    };
  },
  async save_activity(c) {
    need(c, ...STAFF);
    const b = c.b;
    let deadline: string | null = null;
    if (b.deadline) {
      const d = new Date(b.deadline);
      if (isNaN(+d)) throw bad("Deadline is invalid.");
      deadline = d.toISOString();
    }
    const f: Record<string, unknown> = {
      title: str(b.title, 3, 150, "Title"), description: str(b.description, 3, 4000, "Description"),
      instructions: opt(b.instructions, 4000, "Instructions"), deadline, allow_resubmit: !!b.allow_resubmit,
    };
    let old: any = null;
    if (b.id) {
      const { data } = await db.from("activities").select("*").eq("id", uuid(b.id)).maybeSingle();
      if (!data) throw new HttpError(404, "NOT_FOUND", "Activity not found.");
      old = data;
    }
    if (b.reference_file_path) {
      f.reference_file_path = await ownFile("activity-reference-files", b.reference_file_path, c.user.id);
      f.reference_file_name = opt(b.reference_file_name, 120, "File name");
    } else if (b.remove_reference) {
      f.reference_file_path = null;
      f.reference_file_name = null;
    }
    const { error } = old
      ? await db.from("activities").update(f).eq("id", old.id)
      : await db.from("activities").insert({ ...f, status: "published", created_by: c.user.id });
    if (error) throw dbErr(error);
    if (old?.reference_file_path && "reference_file_path" in f && f.reference_file_path !== old.reference_file_path) {
      await dropFile("activity-reference-files", old.reference_file_path);
    }
    return { ok: true };
  },
  async set_activity_status(c) {
    need(c, ...STAFF);
    const status = String(c.b.status);
    if (!["published", "closed", "archived"].includes(status)) throw bad("Invalid status.");
    const { error } = await db.from("activities").update({ status }).eq("id", uuid(c.b.id));
    if (error) throw dbErr(error);
    return { ok: true };
  },
  async submissions_list(c) {
    need(c, ...STAFF);
    let q = db.from("activity_submissions")
      .select("*, activities(title), students(photo_path, mobile_number, father_name)")
      .order("submitted_at", { ascending: false }).limit(500);
    if (c.b.activity_id) q = q.eq("activity_id", uuid(c.b.activity_id));
    const s = search(c.b.q);
    if (s) q = q.or(orFilter(s, "student_name_snapshot", "e_punjab_id_snapshot", "roll_number_snapshot"));
    const { data, error } = await q;
    if (error) throw dbErr(error);
    const shots = await signMap("activity-submissions", (data ?? []).map((x) => x.screenshot_path));
    const ph = await signMap("student-photos", (data ?? []).map((x) => x.students?.photo_path));
    return {
      submissions: (data ?? []).map((x) => ({
        ...x, activity_title: x.activities?.title ?? "", father_name: x.students?.father_name ?? "",
        mobile_number: x.students?.mobile_number ?? null, screenshot_url: shots[x.screenshot_path] ?? null,
        photo_url: x.students?.photo_path ? ph[x.students.photo_path] ?? null : null,
        activities: undefined, students: undefined,
      })),
    };
  },

  // ---------- admin only ----------
  async bulk_add_students(c) {
    need(c, "admin");
    const rows = c.b.rows;
    if (!Array.isArray(rows) || !rows.length || rows.length > 100) throw bad("Send 1 to 100 rows.");
    const cls = await getClass();
    const hash = await hashPw(DEFAULT_PASSWORD); // hashed once, same default for all
    const results: { row: number; ok: boolean; error?: string }[] = [];
    for (let i = 0; i < rows.length; i++) {
      try {
        const { error } = await db.from("students").insert({
          ...studentFields(rows[i]), class_id: cls.id, password_hash: hash, must_change_password: true, created_by: c.user.id,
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
    need(c, "admin");
    const { error } = await db.from("students")
      .update({ ...studentFields(c.b), is_active: c.b.is_active !== false }).eq("id", uuid(c.b.id));
    if (error) throw dbErr(error);
    return { ok: true };
  },
  async reset_student_password(c) {
    need(c, "admin");
    const { error } = await db.from("students")
      .update({ password_hash: await hashPw(DEFAULT_PASSWORD), must_change_password: true }).eq("id", uuid(c.b.id));
    if (error) throw dbErr(error);
    return { ok: true };
  },
  async list_staff(c) {
    need(c, "admin");
    const { data } = await db.from("staff").select("id, name, username, role, is_active, created_at").order("created_at");
    return { staff: data ?? [] };
  },
  async add_staff(c) {
    need(c, "admin");
    const role = String(c.b.role);
    if (!["teacher", "admin"].includes(role)) throw bad("Invalid role.");
    const { error } = await db.from("staff").insert({
      name: str(c.b.name, 2, 80, "Name"), username: username(c.b.username), role,
      password_hash: await hashPw(pw(c.b.password)),
    });
    if (error) throw dbErr(error);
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
    const c: Ctx = { who: a?.who ?? null, user: a?.user ?? null, b, ip };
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
