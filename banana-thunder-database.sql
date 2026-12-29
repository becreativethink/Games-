-- =====================================================================
-- School Activity & Leave Portal : DATABASE + STORAGE + SECURITY  (multi school, multi class)
-- Run this WHOLE file once in Supabase > SQL Editor > Run.
-- It is safe to run on your existing database (it upgrades it, keeps all data)
-- and also safe on a brand new project. It can be run again without harm.
--
-- WHAT IT BUILDS
--  schools -> classes -> students            (every class belongs to one school)
--  teacher_classes                           (which teacher can see which classes)
--  activity_classes                          (one activity can go to many classes)
--  Leaves and screenshot submissions remember their class and school.
--
-- SECURITY MODEL
--  * RLS is ENABLED on every table and NO policies are created for the anon/authenticated
--    roles, so nobody can read/write with the public key. All access goes through the
--    Edge Function, which checks role + school + class first.
--  * Storage buckets are PRIVATE; files open only through short-lived signed links.
-- =====================================================================

create extension if not exists btree_gist;   -- needed for leave-overlap block
create extension if not exists pgcrypto;     -- gen_random_uuid()

-- ---------- helper: updated_at trigger ----------
create or replace function set_updated_at() returns trigger
language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- ---------- classes (one row now; ready for many later) ----------
create table if not exists classes (
  id         uuid primary key default gen_random_uuid(),
  class_name text not null,
  section    text not null,
  created_at timestamptz not null default now(),
  unique (class_name, section)
);
insert into classes (class_name, section)
  select '11th', 'Q' where not exists (select 1 from classes);

-- ---------- staff (admin + teachers) ----------
create table if not exists staff (
  id            uuid primary key default gen_random_uuid(),
  name          text not null check (char_length(name) between 2 and 80),
  username      text not null unique check (username = lower(username) and username ~ '^[a-z0-9._-]{3,30}$'),
  role          text not null check (role in ('admin','teacher')),
  password_hash text not null,
  is_active     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
drop trigger if exists staff_updated on staff;
create trigger staff_updated before update on staff
  for each row execute function set_updated_at();

-- ---------- students ----------
create table if not exists students (
  id                   uuid primary key default gen_random_uuid(),
  class_id             uuid not null references classes(id),
  student_name         text not null check (char_length(student_name) between 2 and 80),
  father_name          text not null check (char_length(father_name) between 2 and 80),
  roll_number          int  not null check (roll_number between 1 and 999),
  dob                  date not null,
  mobile_number        text not null check (mobile_number ~ '^[6-9][0-9]{9}$'),
  e_punjab_id          text not null check (e_punjab_id ~ '^[A-Za-z0-9-]{4,30}$'),
  photo_path           text,
  password_hash        text not null,
  must_change_password boolean not null default true,
  is_active            boolean not null default true,
  created_by           uuid references staff(id) on delete set null,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),
  unique (class_id, roll_number)
);
create unique index if not exists students_epid_uq on students (lower(e_punjab_id));
drop trigger if exists students_updated on students;
create trigger students_updated before update on students
  for each row execute function set_updated_at();

-- ---------- leave applications ----------
create table if not exists leave_applications (
  id                    uuid primary key default gen_random_uuid(),
  student_id            uuid not null references students(id) on delete restrict,
  student_name_snapshot text not null,
  father_name_snapshot  text not null,
  class_snapshot        text not null,
  section_snapshot      text not null,
  roll_number_snapshot  int  not null,
  e_punjab_id_snapshot  text not null,
  subject               text not null check (char_length(subject) between 3 and 150),
  leave_start_date      date not null,
  leave_end_date        date not null,
  reason                text not null check (char_length(reason) between 5 and 2000),
  attachment_path       text,
  attachment_name       text,
  submitted_at          timestamptz not null default now(),
  check (leave_end_date >= leave_start_date),
  -- same student cannot have two leaves that overlap in dates
  constraint leave_no_overlap exclude using gist (
    student_id with =,
    daterange(leave_start_date, leave_end_date, '[]') with &&
  )
);
create index if not exists leave_submitted_idx on leave_applications (submitted_at desc);
create index if not exists leave_dates_idx on leave_applications (leave_start_date, leave_end_date);
create index if not exists leave_roll_idx on leave_applications (roll_number_snapshot);

-- ---------- activities ----------
create table if not exists activities (
  id                  uuid primary key default gen_random_uuid(),
  title               text not null check (char_length(title) between 3 and 150),
  description         text not null check (char_length(description) between 3 and 4000),
  instructions        text check (char_length(instructions) <= 4000),
  reference_file_path text,
  reference_file_name text,
  deadline            timestamptz,
  allow_resubmit      boolean not null default false,
  status              text not null default 'published' check (status in ('published','closed','archived')),
  created_by          uuid references staff(id) on delete set null,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);
create index if not exists activities_status_idx on activities (status, created_at desc);
drop trigger if exists activities_updated on activities;
create trigger activities_updated before update on activities
  for each row execute function set_updated_at();

-- ---------- activity submissions (one per student per activity) ----------
create table if not exists activity_submissions (
  id                   uuid primary key default gen_random_uuid(),
  activity_id          uuid not null references activities(id) on delete cascade,
  student_id           uuid not null references students(id) on delete restrict,
  student_name_snapshot text not null,
  roll_number_snapshot int  not null,
  e_punjab_id_snapshot text not null,
  screenshot_path      text not null,
  description          text check (char_length(description) <= 1000),
  is_late              boolean not null default false,
  submitted_at         timestamptz not null default now(),
  unique (activity_id, student_id)
);
create index if not exists subs_activity_idx on activity_submissions (activity_id, submitted_at desc);
create index if not exists subs_student_idx on activity_submissions (student_id);

-- ---------- rate limiting (abuse protection) ----------
create table if not exists rate_limits (
  key          text primary key,
  window_start timestamptz not null default now(),
  hits         int not null default 1
);

create or replace function rate_hit(p_key text, p_max int, p_window int)
returns boolean language plpgsql security definer set search_path = public as $$
declare r rate_limits;
begin
  insert into rate_limits (key, window_start, hits) values (p_key, now(), 1)
  on conflict (key) do update set
    hits = case when rate_limits.window_start < now() - make_interval(secs => p_window)
                then 1 else rate_limits.hits + 1 end,
    window_start = case when rate_limits.window_start < now() - make_interval(secs => p_window)
                then now() else rate_limits.window_start end
  returning * into r;
  return r.hits <= p_max;
end $$;

revoke all on function rate_hit(text, int, int) from public, anon, authenticated;
grant execute on function rate_hit(text, int, int) to service_role;

-- ---------- ROW LEVEL SECURITY : on, with no public policies ----------
alter table classes              enable row level security;
alter table staff                enable row level security;
alter table students             enable row level security;
alter table leave_applications   enable row level security;
alter table activities           enable row level security;
alter table activity_submissions enable row level security;
alter table rate_limits          enable row level security;

revoke all on all tables in schema public from anon, authenticated;
grant all on all tables in schema public to service_role;

-- =====================================================================
-- PART B : MULTI SCHOOL / MULTI CLASS UPGRADE
-- =====================================================================

-- ---------- schools ----------
create table if not exists schools (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 2 and 80),
  is_active  boolean not null default true,
  created_at timestamptz not null default now()
);
create unique index if not exists schools_name_uq on schools (lower(name));

-- the school that already exists (your current 11th Q data). Rename it later in the app.
insert into schools (name) select 'My School' where not exists (select 1 from schools);

-- ---------- classes belong to a school ----------
alter table classes add column if not exists school_id uuid references schools(id);
update classes set school_id = (select id from schools order by created_at limit 1) where school_id is null;
alter table classes alter column school_id set not null;
alter table classes drop constraint if exists classes_class_name_section_key;
create unique index if not exists classes_school_cls_sec_uq on classes (school_id, lower(class_name), lower(section));
create index if not exists classes_school_idx on classes (school_id);

-- ---------- teachers belong to one school ----------
alter table staff add column if not exists school_id uuid references schools(id);
update staff set school_id = (select id from schools order by created_at limit 1)
  where role = 'teacher' and school_id is null;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'staff_teacher_school_chk') then
    alter table staff add constraint staff_teacher_school_chk check (role <> 'teacher' or school_id is not null);
  end if;
end $$;

-- ---------- which classes a teacher may access ----------
create table if not exists teacher_classes (
  staff_id uuid not null references staff(id) on delete cascade,
  class_id uuid not null references classes(id) on delete cascade,
  primary key (staff_id, class_id)
);
create index if not exists teacher_classes_class_idx on teacher_classes (class_id);
-- existing teachers keep access to the existing class(es) of their school
insert into teacher_classes (staff_id, class_id)
  select st.id, c.id from staff st join classes c on c.school_id = st.school_id
  where st.role = 'teacher'
    and not exists (select 1 from teacher_classes)   -- only the very first time, so later changes by the admin are never undone
  on conflict do nothing;

-- ---------- students: school ----------
alter table students add column if not exists school_id uuid references schools(id);
update students s set school_id = c.school_id from classes c where c.id = s.class_id and s.school_id is null;
alter table students alter column school_id set not null;
create index if not exists students_class_idx on students (class_id);
create index if not exists students_school_idx on students (school_id);

-- ---------- leave applications: class + school ----------
alter table leave_applications add column if not exists class_id uuid references classes(id);
alter table leave_applications add column if not exists school_id uuid references schools(id);
alter table leave_applications add column if not exists school_snapshot text;
update leave_applications l
   set class_id = s.class_id, school_id = s.school_id, school_snapshot = sc.name
  from students s join schools sc on sc.id = s.school_id
 where s.id = l.student_id and l.class_id is null;
alter table leave_applications alter column class_id set not null;
alter table leave_applications alter column school_id set not null;
create index if not exists leave_class_idx on leave_applications (class_id, submitted_at desc);

-- ---------- activities can go to many classes ----------
create table if not exists activity_classes (
  activity_id uuid not null references activities(id) on delete cascade,
  class_id    uuid not null references classes(id) on delete cascade,
  primary key (activity_id, class_id)
);
create index if not exists activity_classes_class_idx on activity_classes (class_id);
-- existing activities belong to the existing class
insert into activity_classes (activity_id, class_id)
  select a.id, (select id from classes order by created_at limit 1)
  from activities a
  where not exists (select 1 from activity_classes ac where ac.activity_id = a.id)
    and exists (select 1 from classes);

-- ---------- screenshot submissions: class + school ----------
alter table activity_submissions add column if not exists class_id uuid references classes(id);
alter table activity_submissions add column if not exists school_id uuid references schools(id);
alter table activity_submissions add column if not exists school_snapshot text;
alter table activity_submissions add column if not exists class_snapshot text;
alter table activity_submissions add column if not exists section_snapshot text;
update activity_submissions x
   set class_id = s.class_id, school_id = s.school_id, school_snapshot = sc.name,
       class_snapshot = cl.class_name, section_snapshot = cl.section
  from students s
  join schools sc on sc.id = s.school_id
  join classes cl on cl.id = s.class_id
 where s.id = x.student_id and x.class_id is null;
alter table activity_submissions alter column class_id set not null;
alter table activity_submissions alter column school_id set not null;
create index if not exists subs_class_idx on activity_submissions (class_id, submitted_at desc);

-- ---------- security for the new tables ----------
alter table schools             enable row level security;
alter table teacher_classes     enable row level security;
alter table activity_classes    enable row level security;

revoke all on all tables in schema public from anon, authenticated;
grant all on all tables in schema public to service_role;

-- make the API see the new tables/columns right away
notify pgrst, 'reload schema';

-- =====================================================================
-- PART C  (v3): gender + Help & Support tickets.  Safe to re-run.
-- =====================================================================
alter table students add column if not exists gender text;
alter table staff    add column if not exists gender text;
alter table students drop constraint if exists students_gender_chk;
alter table students add constraint students_gender_chk
  check (gender is null or gender in ('male','female','other','prefer_not_to_say'));
alter table staff drop constraint if exists staff_gender_chk;
alter table staff add constraint staff_gender_chk
  check (gender is null or gender in ('male','female','other','prefer_not_to_say'));

create table if not exists tickets (
  id          uuid primary key default gen_random_uuid(),
  ticket_no   bigint generated always as identity,
  user_role   text not null check (user_role in ('student','teacher')),
  student_id  uuid references students(id),
  staff_id    uuid references staff(id),
  school_id   uuid references schools(id),
  subject     text not null check (char_length(subject) between 3 and 150),
  description text not null check (char_length(description) between 5 and 4000),
  category    text not null check (category in ('question','technical','complaint','request','other')),
  status      text not null default 'open' check (status in ('open','in_progress','resolved','closed')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  check ((user_role = 'student' and student_id is not null and staff_id is null)
      or (user_role = 'teacher' and staff_id is not null and student_id is null))
);
create unique index if not exists tickets_no_uq on tickets(ticket_no);
create index if not exists tickets_student_idx on tickets(student_id);
create index if not exists tickets_staff_idx   on tickets(staff_id);
create index if not exists tickets_school_idx  on tickets(school_id, status);
drop trigger if exists tickets_updated on tickets;
create trigger tickets_updated before update on tickets
  for each row execute function set_updated_at();

create table if not exists ticket_messages (
  id          uuid primary key default gen_random_uuid(),
  ticket_id   uuid not null references tickets(id),
  sender_role text not null check (sender_role in ('student','teacher','admin')),
  sender_name text not null,
  body        text not null check (char_length(body) between 1 and 4000),
  created_at  timestamptz not null default now()
);
create index if not exists ticket_messages_idx on ticket_messages(ticket_id, created_at);

alter table tickets         enable row level security;
alter table ticket_messages enable row level security;
revoke all on all tables in schema public from anon, authenticated;
grant all on all tables in schema public to service_role;
notify pgrst, 'reload schema';

-- =====================================================================
-- PART D  (v4): doubts, support attachments, CSV import log,
--               one activity record PER CLASS.   Safe to re-run.
-- =====================================================================

-- ---------- 1. activities: Draft / Published / Completed / Closed / Archived ----------
alter table activities drop constraint if exists activities_status_check;
alter table activities add  constraint activities_status_check
  check (status in ('draft','published','completed','closed','archived'));
alter table activities add column if not exists group_id uuid;      -- links the copies made together
alter table activities add column if not exists start_at timestamptz; -- optional start date
create index if not exists activities_group_idx on activities(group_id);

-- split every old multi-class activity into one activity per class
do $$
declare a record; l record; new_id uuid;
begin
  for a in
    select activity_id from activity_classes group by activity_id having count(*) > 1
  loop
    update activities set group_id = coalesce(group_id, id) where id = a.activity_id;
    for l in
      select class_id from activity_classes where activity_id = a.activity_id
      order by class_id offset 1
    loop
      insert into activities (title, description, instructions, reference_file_path, reference_file_name,
                              deadline, allow_resubmit, status, created_by, group_id, start_at)
        select title, description, instructions, reference_file_path, reference_file_name,
               deadline, allow_resubmit, status, created_by, group_id, start_at
        from activities where id = a.activity_id
        returning id into new_id;
      update activity_classes set activity_id = new_id
        where activity_id = a.activity_id and class_id = l.class_id;
      update activity_submissions set activity_id = new_id
        where activity_id = a.activity_id and class_id = l.class_id;
    end loop;
  end loop;
end $$;
update activities set group_id = id where group_id is null;
-- from now on an activity belongs to exactly ONE class
create unique index if not exists activity_classes_one_uq on activity_classes(activity_id);

-- ---------- 2. attachments (screenshots) on support messages ----------
alter table ticket_messages add column if not exists attachments jsonb not null default '[]'::jsonb;

-- ---------- 3. activity doubts ----------
create table if not exists doubts (
  id          uuid primary key default gen_random_uuid(),
  activity_id uuid not null references activities(id),
  student_id  uuid not null references students(id),
  teacher_id  uuid references staff(id),
  school_id   uuid not null references schools(id),
  class_id    uuid not null references classes(id),
  description text not null check (char_length(description) between 5 and 4000),
  status      text not null default 'open' check (status in ('open','answered','resolved')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists doubts_student_idx on doubts(student_id, created_at desc);
create index if not exists doubts_class_idx   on doubts(class_id, status);
create index if not exists doubts_act_idx     on doubts(activity_id);
drop trigger if exists doubts_updated on doubts;
create trigger doubts_updated before update on doubts
  for each row execute function set_updated_at();

create table if not exists doubt_messages (
  id          uuid primary key default gen_random_uuid(),
  doubt_id    uuid not null references doubts(id),
  sender_role text not null check (sender_role in ('student','teacher','admin')),
  sender_name text not null,
  body        text not null check (char_length(body) between 1 and 4000),
  attachments jsonb not null default '[]'::jsonb,
  created_at  timestamptz not null default now()
);
create index if not exists doubt_messages_idx on doubt_messages(doubt_id, created_at);

-- ---------- 4. CSV import batches + audit log ----------
create table if not exists import_batches (
  id             uuid primary key default gen_random_uuid(),
  created_by     uuid references staff(id),
  school_id      uuid not null references schools(id),
  class_id       uuid not null references classes(id),
  total_rows     int not null default 0,
  added          int not null default 0,
  updated        int not null default 0,
  skipped        int not null default 0,
  duplicates_prevented int not null default 0,
  failed         int not null default 0,
  rolled_back_at timestamptz,
  created_at     timestamptz not null default now()
);
create table if not exists import_log (
  id         uuid primary key default gen_random_uuid(),
  batch_id   uuid not null references import_batches(id),
  row_no     int not null,
  action     text not null check (action in ('created','updated','skipped','duplicate_prevented','failed')),
  student_id uuid references students(id),
  confidence numeric,
  old_values jsonb,
  new_values jsonb,
  error      text,
  created_at timestamptz not null default now()
);
create index if not exists import_log_batch_idx on import_log(batch_id, row_no);

-- ---------- 5. private bucket for support/doubt screenshots ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('support-files', 'support-files', false, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = false,
  file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- ---------- 6. security ----------
alter table doubts          enable row level security;
alter table doubt_messages  enable row level security;
alter table import_batches  enable row level security;
alter table import_log      enable row level security;
revoke all on all tables in schema public from anon, authenticated;
grant all on all tables in schema public to service_role;
notify pgrst, 'reload schema';

-- =====================================================================
-- PART E (v5): login monitor, class notices, admin delete + full reset
-- =====================================================================
alter table students add column if not exists last_seen_at timestamptz;
alter table staff    add column if not exists last_seen_at timestamptz;
create index if not exists students_seen_idx on students(last_seen_at);
create index if not exists staff_seen_idx    on staff(last_seen_at);

create table if not exists login_events (
  id          uuid primary key default gen_random_uuid(),
  user_role   text not null check (user_role in ('student','teacher','admin')),
  user_id     uuid,
  user_name   text not null,
  school_name text,
  class_label text,
  created_at  timestamptz not null default now()
);
create index if not exists login_events_time_idx on login_events(created_at desc);

create table if not exists notices (
  id          uuid primary key default gen_random_uuid(),
  school_id   uuid not null references schools(id),
  class_id    uuid not null references classes(id),
  created_by  uuid references staff(id) on delete set null,
  author_name text not null,
  title       text not null check (char_length(title) between 3 and 150),
  body        text not null check (char_length(body) between 3 and 4000),
  created_at  timestamptz not null default now()
);
create index if not exists notices_class_idx on notices(class_id, created_at desc);

-- One atomic delete (all-or-nothing) for any kind of record. It returns the storage
-- files that belonged to the deleted rows so the Edge Function can remove them too.
create or replace function admin_delete(p_kind text, p_ids uuid[]) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  ids uuid[] := coalesce(p_ids, '{}');
  st uuid[] := '{}'; ac uuid[] := '{}'; cl uuid[] := '{}'; sf uuid[] := '{}';
  dbt uuid[] := '{}'; tk uuid[] := '{}'; sb uuid[] := '{}'; lv uuid[] := '{}';
  sc uuid[] := '{}';
  n jsonb;
begin
  if p_kind not in ('school','class','teacher','student','activity','submission','leave','doubt','ticket','notice') then
    raise exception 'bad kind';
  end if;
  create temp table if not exists _f(bucket text, path text) on commit drop;
  delete from _f where bucket is not null;

  if p_kind = 'school' then
    sc := ids;
    cl := array(select id from classes where school_id = any(sc));
    sf := array(select id from staff where school_id = any(sc) and role = 'teacher');
  elsif p_kind = 'class' then cl := ids;
  elsif p_kind = 'teacher' then sf := array(select id from staff where id = any(ids) and role = 'teacher');
  elsif p_kind = 'student' then st := ids;
  elsif p_kind = 'activity' then ac := ids;
  elsif p_kind = 'submission' then sb := ids;
  elsif p_kind = 'leave' then lv := ids;
  elsif p_kind = 'doubt' then dbt := ids;
  elsif p_kind = 'ticket' then tk := ids;
  end if;

  st := st || array(select id from students where class_id = any(cl));
  ac := ac || array(select activity_id from activity_classes where class_id = any(cl));

  -- doubts
  dbt := dbt || array(select id from doubts where student_id = any(st) or activity_id = any(ac) or class_id = any(cl) or school_id = any(sc));
  insert into _f select 'support-files', x from doubt_messages m, jsonb_array_elements_text(m.attachments) x where m.doubt_id = any(dbt);
  delete from doubt_messages where doubt_id = any(dbt);
  delete from doubts where id = any(dbt);
  -- support tickets
  tk := tk || array(select id from tickets where student_id = any(st) or staff_id = any(sf) or school_id = any(sc));
  insert into _f select 'support-files', x from ticket_messages m, jsonb_array_elements_text(m.attachments) x where m.ticket_id = any(tk);
  delete from ticket_messages where ticket_id = any(tk);
  delete from tickets where id = any(tk);
  -- screenshots (submissions)
  sb := sb || array(select id from activity_submissions where student_id = any(st) or activity_id = any(ac));
  insert into _f select 'activity-submissions', screenshot_path from activity_submissions where id = any(sb) and screenshot_path is not null;
  delete from activity_submissions where id = any(sb);
  -- leave applications
  lv := lv || array(select id from leave_applications where student_id = any(st));
  insert into _f select 'leave-attachments', attachment_path from leave_applications where id = any(lv) and attachment_path is not null;
  delete from leave_applications where id = any(lv);
  -- csv import history
  delete from import_log where batch_id in (select id from import_batches where class_id = any(cl) or school_id = any(sc));
  update import_log set student_id = null where student_id = any(st);
  delete from import_batches where class_id = any(cl) or school_id = any(sc);
  update import_batches set created_by = null where created_by = any(sf);
  -- activities
  insert into _f select 'activity-reference-files', a.reference_file_path from activities a
    where a.id = any(ac) and a.reference_file_path is not null
      and not exists (select 1 from activities o where o.reference_file_path = a.reference_file_path and o.id <> all(ac));
  delete from activity_classes where activity_id = any(ac);
  delete from activities where id = any(ac);
  -- notices
  delete from notices where id = any(ids) and p_kind = 'notice';
  delete from notices where class_id = any(cl) or school_id = any(sc);
  -- students
  insert into _f select 'student-photos', photo_path from students where id = any(st) and photo_path is not null;
  delete from students where id = any(st);
  -- teachers
  update doubts set teacher_id = null where teacher_id = any(sf);
  update notices set created_by = null where created_by = any(sf);
  delete from teacher_classes where staff_id = any(sf) or class_id = any(cl);
  delete from staff where id = any(sf) and role = 'teacher';
  -- classes + schools
  delete from classes where id = any(cl);
  delete from schools where id = any(sc);

  select coalesce(jsonb_object_agg(bucket, paths), '{}'::jsonb) into n
    from (select bucket, jsonb_agg(path) paths from _f group by bucket) q;
  return n;
end $$;

-- wipe everything (used by the full restart). Admin account is removed too, so the
-- site goes back to the first-time setup screen.
create or replace function admin_wipe_all() returns void
language plpgsql security definer set search_path = public as $$
begin
  truncate table import_log, import_batches, doubt_messages, doubts, ticket_messages, tickets, notices,
    login_events, activity_submissions, leave_applications, activity_classes, activities,
    teacher_classes, students, staff, classes, schools, rate_limits restart identity cascade;
end $$;
revoke all on function admin_delete(text, uuid[]) from public, anon, authenticated;
revoke all on function admin_wipe_all() from public, anon, authenticated;
grant execute on function admin_delete(text, uuid[]) to service_role;
grant execute on function admin_wipe_all() to service_role;

alter table login_events enable row level security;
alter table notices      enable row level security;
revoke all on all tables in schema public from anon, authenticated;
grant all on all tables in schema public to service_role;
notify pgrst, 'reload schema';

-- ---------- STORAGE: 4 private buckets ----------
-- file_size_limit and allowed_mime_types are enforced by Supabase Storage
-- itself, so even a hacked browser cannot upload bigger/other files.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('student-photos', 'student-photos', false, 2097152,
     array['image/jpeg','image/png','image/webp']),
  ('leave-attachments', 'leave-attachments', false, 10485760,
     array['image/jpeg','image/png','image/webp','application/pdf']),
  ('activity-reference-files', 'activity-reference-files', false, 10485760,
     array['image/jpeg','image/png','image/webp','application/pdf',
           'application/vnd.openxmlformats-officedocument.wordprocessingml.document']),
  ('activity-submissions', 'activity-submissions', false, 10485760,
     array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- No policies on storage.objects on purpose: only the service role
-- (Edge Function) can create signed upload / download URLs.

-- ---------- check: shows what you have now ----------
select (select count(*) from schools)        as schools,
       (select count(*) from classes)        as classes,
       (select count(*) from students)       as students,
       (select count(*) from staff)          as staff,
       (select count(*) from teacher_classes) as teacher_class_links,
       (select count(*) from activity_classes) as activity_class_links,
       (select count(*) from tickets) as tickets,
       (select count(*) from doubts) as doubts,
       (select count(*) from notices) as notices;

-- v10: in-app notifications + progress helper
create table if not exists notifications (
  id         uuid primary key default gen_random_uuid(),
  student_id uuid references students(id) on delete cascade,
  staff_id   uuid references staff(id) on delete cascade,
  kind       text not null check (kind in ('activity','reminder','notice','doubt','leave')),
  title      text not null check (char_length(title) between 1 and 200),
  body       text,
  ref_id     uuid,
  created_at timestamptz not null default now(),
  read_at    timestamptz,
  check ((student_id is not null)::int + (staff_id is not null)::int = 1)
);
create index if not exists notif_student_idx on notifications (student_id, created_at desc);
create index if not exists notif_staff_idx   on notifications (staff_id, created_at desc);
alter table notifications enable row level security;
revoke all on notifications from anon, authenticated;

create or replace function class_student_counts(p_ids uuid[])
returns table(class_id uuid, n bigint)
language sql security definer set search_path = public as
$$ select s.class_id, count(*)::bigint from students s where s.is_active and s.class_id = any(p_ids) group by s.class_id $$;
revoke all on function class_student_counts(uuid[]) from public, anon, authenticated;
grant execute on function class_student_counts(uuid[]) to service_role;
notify pgrst, 'reload schema';


-- ===== v11: School Admin role, privacy/terms, required images =====
-- ===== v11: school_admin role, required images, class/ticket/legal notifications, privacy policy + terms =====
alter table staff drop constraint if exists staff_role_check;
alter table staff add constraint staff_role_check check (role in ('admin','teacher','school_admin'));
alter table staff drop constraint if exists staff_teacher_school_chk;
alter table staff add constraint staff_teacher_school_chk check (role = 'admin' or school_id is not null);

alter table activities add column if not exists required_images int not null default 1;
alter table activities drop constraint if exists activities_required_images_chk;
alter table activities add constraint activities_required_images_chk check (required_images between 1 and 10);
alter table activity_submissions add column if not exists extra_paths text[] not null default '{}';

alter table notifications drop constraint if exists notifications_kind_check;
alter table notifications add constraint notifications_kind_check
  check (kind in ('activity','reminder','notice','doubt','leave','class','ticket','legal'));

-- one document per (kind, audience, class). class_id null = "all classes".
create table if not exists legal_docs (
  id         uuid primary key default gen_random_uuid(),
  kind       text not null check (kind in ('privacy','terms')),
  audience   text not null check (audience in ('student','teacher')),
  class_id   uuid references classes(id) on delete cascade,
  title      text not null check (char_length(title) between 2 and 150),
  body       text not null check (char_length(body) between 10 and 60000),
  version    int  not null default 1,
  updated_at timestamptz not null default now(),
  updated_by uuid references staff(id) on delete set null
);
create unique index if not exists legal_docs_scope_uq
  on legal_docs (kind, audience, coalesce(class_id, '00000000-0000-0000-0000-000000000000'::uuid));
create table if not exists legal_accept (
  id          uuid primary key default gen_random_uuid(),
  doc_id      uuid not null references legal_docs(id) on delete cascade,
  student_id  uuid references students(id) on delete cascade,
  staff_id    uuid references staff(id) on delete cascade,
  version     int not null,
  accepted_at timestamptz not null default now(),
  check ((student_id is not null)::int + (staff_id is not null)::int = 1)
);
create unique index if not exists legal_accept_s_uq on legal_accept (doc_id, student_id, version) where student_id is not null;
create unique index if not exists legal_accept_t_uq on legal_accept (doc_id, staff_id, version) where staff_id is not null;
alter table legal_docs enable row level security;
alter table legal_accept enable row level security;
revoke all on legal_docs, legal_accept from anon, authenticated;
grant all on legal_docs, legal_accept to service_role;
create table if not exists public.app_secrets (name text primary key, value text not null);
alter table public.app_secrets enable row level security;
revoke all on public.app_secrets from anon, authenticated;
-- VAPID keys are inserted into app_secrets separately (never stored in this file)
create table if not exists public.push_subs (
 id uuid primary key default gen_random_uuid(),
 student_id uuid references public.students(id) on delete cascade,
 staff_id uuid references public.staff(id) on delete cascade,
 endpoint text not null unique, p256dh text not null, auth text not null,
 created_at timestamptz not null default now(),
 check ((student_id is null) <> (staff_id is null)));
create index if not exists push_subs_student_idx on public.push_subs(student_id);
create index if not exists push_subs_staff_idx on public.push_subs(staff_id);
alter table public.push_subs enable row level security;
revoke all on public.push_subs from anon, authenticated;
alter table public.push_subs add column if not exists portal text;
