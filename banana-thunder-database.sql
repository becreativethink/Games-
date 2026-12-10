-- =====================================================================
-- School Student Activity & Leave Portal : DATABASE + STORAGE + SECURITY
-- Run this whole file once in Supabase Dashboard > SQL Editor.
--
-- SECURITY MODEL
--  * RLS is ENABLED on every table and NO policies are created for the
--    anon/authenticated roles. So nobody can read/write using the public
--    key. All data access happens inside the Edge Function (server side),
--    which checks login + role first, then uses the service role.
--  * Storage buckets are PRIVATE with no storage policies. Files are
--    only reachable through short-lived signed URLs made by the function.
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
insert into classes (class_name, section) values ('11th', 'Q')
  on conflict do nothing;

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
