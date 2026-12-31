-- =============================================================================
-- Portfolio Upgrade v2 Migration
-- =============================================================================
-- Run this ONCE in Supabase -> SQL Editor -> New query -> Run.
-- Safe to re-run (uses IF NOT EXISTS, DROP POLICY IF EXISTS, idempotent seeds).
--
-- What this adds:
--   1. `is_visible` (Show/Hide toggle, enforced by RLS!) on ALL content tables
--   2. `featured` flag on certifications, achievements, skills, internships, hackathons
--   3. New tables: `internships`, `hackathons`, `site_profile`, `analytics_events`
--   4. Public Storage bucket `portfolio-assets` (admin-only upload/update/delete)
--      for Profile Photo & Resume PDF uploads from /admin
-- =============================================================================

-- =============================================================================
-- 1. ADD `is_visible` & `featured` TO EXISTING TABLES
-- =============================================================================

alter table public.projects       add column if not exists is_visible boolean not null default true;
alter table public.certifications add column if not exists is_visible boolean not null default true;
alter table public.certifications add column if not exists featured   boolean not null default false;
alter table public.achievements   add column if not exists is_visible boolean not null default true;
alter table public.achievements   add column if not exists featured   boolean not null default false;
alter table public.skills         add column if not exists is_visible boolean not null default true;
alter table public.skills         add column if not exists featured   boolean not null default false;

-- Upgrade public SELECT policies so disabled/hidden items CANNOT be read by visitors even via API
drop policy if exists "Public read projects"       on public.projects;
drop policy if exists "Public read certifications" on public.certifications;
drop policy if exists "Public read achievements"   on public.achievements;
drop policy if exists "Public read skills"         on public.skills;

create policy "Public read projects"
  on public.projects for select
  using (is_visible = true or public.is_admin());

create policy "Public read certifications"
  on public.certifications for select
  using (is_visible = true or public.is_admin());

create policy "Public read achievements"
  on public.achievements for select
  using (is_visible = true or public.is_admin());

create policy "Public read skills"
  on public.skills for select
  using (is_visible = true or public.is_admin());

-- =============================================================================
-- 2. INTERNSHIPS TABLE
-- =============================================================================

create table if not exists public.internships (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) > 0),
  organization text not null check (char_length(trim(organization)) > 0),
  location text not null default '',
  period text not null default '',
  highlights text[] not null default '{}',
  featured boolean not null default false,
  is_visible boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_internships_order on public.internships (featured desc, sort_order asc, created_at desc);

drop trigger if exists trg_internships_updated_at on public.internships;
create trigger trg_internships_updated_at
  before update on public.internships
  for each row execute function public.set_updated_at();

alter table public.internships enable row level security;
revoke all on public.internships from anon, authenticated;
grant select on public.internships to anon, authenticated;
grant insert, update, delete on public.internships to authenticated;

drop policy if exists "Public read internships"  on public.internships;
drop policy if exists "Admin insert internships" on public.internships;
drop policy if exists "Admin update internships" on public.internships;
drop policy if exists "Admin delete internships" on public.internships;

create policy "Public read internships"
  on public.internships for select
  using (is_visible = true or public.is_admin());

create policy "Admin insert internships"
  on public.internships for insert to authenticated
  with check (public.is_admin());

create policy "Admin update internships"
  on public.internships for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "Admin delete internships"
  on public.internships for delete to authenticated
  using (public.is_admin());

-- =============================================================================
-- 3. HACKATHONS TABLE
-- =============================================================================

create table if not exists public.hackathons (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) > 0),
  organization text not null check (char_length(trim(organization)) > 0),
  role text not null default '',
  period text not null default '',
  highlights text[] not null default '{}',
  featured boolean not null default false,
  is_visible boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_hackathons_order on public.hackathons (featured desc, sort_order asc, created_at desc);

drop trigger if exists trg_hackathons_updated_at on public.hackathons;
create trigger trg_hackathons_updated_at
  before update on public.hackathons
  for each row execute function public.set_updated_at();

alter table public.hackathons enable row level security;
revoke all on public.hackathons from anon, authenticated;
grant select on public.hackathons to anon, authenticated;
grant insert, update, delete on public.hackathons to authenticated;

drop policy if exists "Public read hackathons"  on public.hackathons;
drop policy if exists "Admin insert hackathons" on public.hackathons;
drop policy if exists "Admin update hackathons" on public.hackathons;
drop policy if exists "Admin delete hackathons" on public.hackathons;

create policy "Public read hackathons"
  on public.hackathons for select
  using (is_visible = true or public.is_admin());

create policy "Admin insert hackathons"
  on public.hackathons for insert to authenticated
  with check (public.is_admin());

create policy "Admin update hackathons"
  on public.hackathons for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "Admin delete hackathons"
  on public.hackathons for delete to authenticated
  using (public.is_admin());

-- Idempotent seed of your existing 3 hackathons
insert into public.hackathons (title, organization, role, period, highlights, featured, is_visible, sort_order)
select * from (
  values
    (
      'Smart India Hackathon (SIH26101) — Internal Round',
      'K L University (KLEF)',
      'Backend Developer (6-Member Team)',
      'SIH26101',
      array[
        'Engineered a backend-driven Skill Intelligence & Learning Platform handling learner profiles, skill tracking, and learning path workflows.',
        'Designed modular Spring Boot controllers and layered Controller–Service–Repository APIs backed by PostgreSQL / MySQL.'
      ],
      true, true, 0
    ),
    (
      'Smart India Hackathon (SIH25016) — Internal Round',
      'K L University • Problem Statement for Govt. of Punjab',
      'Team Lead & Backend Developer',
      'SIH25016',
      array[
        'Led repository management and feature coordination for an Automated Student Attendance Monitoring & Analytics System.',
        'Built Java and Spring Boot REST endpoints with a normalized MySQL schema for student, course, and administrative analytics workflows.'
      ],
      true, true, 10
    ),
    (
      'College Civic-Tech Hackathon — Indian Constitution App',
      'K L University (KLEF)',
      'Full-Stack & Backend Developer',
      'College Hackathon',
      array[
        'Built an interactive educational web application presenting structured constitutional articles, fundamental rights, and duties.',
        'Integrated a responsive HTML5/CSS3 frontend with Spring Boot REST APIs and MySQL persistence.'
      ],
      false, true, 20
    )
) as v(title, organization, role, period, highlights, featured, is_visible, sort_order)
where not exists (
  select 1 from public.hackathons h where h.title = v.title
);

-- =============================================================================
-- 4. SITE PROFILE SINGLETON TABLE (Editable from /admin -> Profile)
-- =============================================================================

create table if not exists public.site_profile (
  id text primary key default 'main' check (id = 'main'),
  name text not null check (char_length(trim(name)) > 0),
  initials text not null default 'CSC',
  role text not null default '',
  roles text[] not null default '{}',
  hero_intro text not null default '',
  location text not null default '',
  email text not null default '',
  github_url text not null default '',
  linkedin_url text not null default '',
  leetcode_url text not null default '',
  codechef_url text not null default '',
  avatar_url text not null default 'images/avatar.svg',
  avatar_alt text not null default 'Developer portrait',
  resume_url text not null default 'resume.pdf',
  availability text not null default '',
  hero_spec jsonb not null default '{}'::jsonb,
  about_paragraphs text[] not null default '{}',
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_site_profile_updated_at on public.site_profile;
create trigger trg_site_profile_updated_at
  before update on public.site_profile
  for each row execute function public.set_updated_at();

alter table public.site_profile enable row level security;
revoke all on public.site_profile from anon, authenticated;
grant select on public.site_profile to anon, authenticated;
grant insert, update, delete on public.site_profile to authenticated;

drop policy if exists "Public read site_profile"  on public.site_profile;
drop policy if exists "Admin insert site_profile" on public.site_profile;
drop policy if exists "Admin update site_profile" on public.site_profile;
drop policy if exists "Admin delete site_profile" on public.site_profile;

create policy "Public read site_profile"
  on public.site_profile for select
  using (true);

create policy "Admin insert site_profile"
  on public.site_profile for insert to authenticated
  with check (public.is_admin());

create policy "Admin update site_profile"
  on public.site_profile for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "Admin delete site_profile"
  on public.site_profile for delete to authenticated
  using (public.is_admin());

-- Idempotent seed of your current profile
insert into public.site_profile (
  id, name, initials, role, roles, hero_intro, location, email,
  github_url, linkedin_url, leetcode_url, codechef_url,
  avatar_url, avatar_alt, resume_url, availability, hero_spec, about_paragraphs
)
values (
  'main',
  'Chintha Sai Charan',
  'CSC',
  'Software Engineering | Backend Engineering | Distributed Systems',
  array[
    'Engineering Backend Systems with Java',
    'Designing Microservices with Spring Boot',
    'Algorithmic Problem Solving (200+ LeetCode)',
    'Building AI Applications with Spring AI',
    'Cloud Native & DevOps Engineering'
  ],
  'Engineering scalable backend systems, solving complex algorithmic problems, and building intelligent applications with Java, Spring Boot, Microservices, and Cloud-Native DevOps.',
  'Andhra Pradesh, India (KLEF)',
  'saicharan.chintha2889@gmail.com',
  'https://github.com/SCChintha',
  'https://www.linkedin.com/in/saicharanchintha2889/',
  'https://leetcode.com/',
  'https://www.codechef.com/',
  'images/avatar.svg',
  'Illustrated developer portrait of Chintha Sai Charan, Computer Science undergraduate',
  'resume.pdf',
  'B.Tech. CSE (2024–2028) • Open to Backend & Cloud SWE Internships',
  '{"degree":"B.Tech. CSE ''28 (KLEF)","cgpa":"9.38 / 10","stack":["Java","Spring Boot","PostgreSQL","Docker"],"currentlyExploring":"Spring AI, Microservices & RAG"}'::jsonb,
  array[
    'I''m a Computer Science undergraduate at Koneru Lakshmaiah Education Foundation (KLEF), specializing in Cloud Native Application Engineering and DevOps with Honors in Embedded Systems & Edge Intelligence.',
    'My engineering focus spans backend application development, microservices architecture, algorithmic problem-solving in Java (200+ LeetCode solved, CodeChef 2-Star), and cloud infrastructure.',
    'I work primarily with Java and the Spring ecosystem — building clean, maintainable services with Spring Boot, Spring Data JPA, OpenFeign, and API Gateways — while exploring Spring AI, LLMs, Ollama, and RAG with PostgreSQL pgvector. Outside engineering, I enjoy graphic design, competitive badminton, fitness, and travel.'
  ]
)
on conflict (id) do nothing;

-- =============================================================================
-- 5. ANALYTICS EVENTS TABLE (Public INSERT only; Admin SELECT/DELETE)
-- =============================================================================

create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null check (event_type in ('page_view', 'resume_click')),
  path text not null default '/' check (char_length(path) <= 200),
  referrer text not null default '' check (char_length(referrer) <= 500),
  created_at timestamptz not null default now()
);

create index if not exists idx_analytics_created_at on public.analytics_events (created_at desc);
create index if not exists idx_analytics_type_created on public.analytics_events (event_type, created_at desc);

alter table public.analytics_events enable row level security;
revoke all on public.analytics_events from anon, authenticated;
grant insert (event_type, path, referrer) on public.analytics_events to anon, authenticated;
grant select, delete on public.analytics_events to authenticated;

drop policy if exists "Public insert analytics" on public.analytics_events;
drop policy if exists "Admin read analytics"    on public.analytics_events;
drop policy if exists "Admin delete analytics"  on public.analytics_events;

create policy "Public insert analytics"
  on public.analytics_events for insert
  to anon, authenticated
  with check (event_type in ('page_view', 'resume_click'));

create policy "Admin read analytics"
  on public.analytics_events for select
  to authenticated
  using (public.is_admin());

create policy "Admin delete analytics"
  on public.analytics_events for delete
  to authenticated
  using (public.is_admin());

-- =============================================================================
-- 6. STORAGE BUCKET FOR PROFILE PHOTO & RESUME PDF UPLOADS
-- =============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-assets',
  'portfolio-assets',
  true,
  10485760, -- 10 MB max
  array['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml', 'application/pdf']
)
on conflict (id) do update set
  public = true,
  file_size_limit = 10485760,
  allowed_mime_types = array['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml', 'application/pdf'];

drop policy if exists "Public read portfolio assets"  on storage.objects;
drop policy if exists "Admin upload portfolio assets" on storage.objects;
drop policy if exists "Admin update portfolio assets" on storage.objects;
drop policy if exists "Admin delete portfolio assets" on storage.objects;

create policy "Public read portfolio assets"
  on storage.objects for select
  using (bucket_id = 'portfolio-assets');

create policy "Admin upload portfolio assets"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio-assets' and public.is_admin());

create policy "Admin update portfolio assets"
  on storage.objects for update to authenticated
  using (bucket_id = 'portfolio-assets' and public.is_admin())
  with check (bucket_id = 'portfolio-assets' and public.is_admin());

create policy "Admin delete portfolio assets"
  on storage.objects for delete to authenticated
  using (bucket_id = 'portfolio-assets' and public.is_admin());

-- =============================================================================
-- 7. VERIFICATION
-- =============================================================================
select 'projects'         as item, count(*) as count from public.projects
union all select 'internships',     count(*) from public.internships
union all select 'hackathons',      count(*) from public.hackathons
union all select 'certifications',  count(*) from public.certifications
union all select 'achievements',    count(*) from public.achievements
union all select 'skills',          count(*) from public.skills
union all select 'site_profile',    count(*) from public.site_profile
union all select 'analytics_events',count(*) from public.analytics_events;
