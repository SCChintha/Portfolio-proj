-- =============================================================================
-- Portfolio Supabase Schema + Row Level Security (RLS) + Seed Data
-- =============================================================================
-- How to run:
--   1. Open your Supabase project -> SQL Editor -> New query
--   2. Paste this entire file and click "Run"
--   3. Safe to re-run (uses IF NOT EXISTS and idempotent seed checks)
--
-- IMPORTANT SECURITY NOTE:
--   Replace 'saicharan.chintha2889@gmail.com' below ONLY if you use a different
--   Supabase Auth login email for your Admin Panel.
--   Also disable public sign-ups:
--   Authentication -> Sign In / Providers -> Email -> Disable "Enable Sign Ups"
--   (or Authentication -> Providers -> Email -> Turn off sign-ups)
-- =============================================================================

-- Required for gen_random_uuid()
create extension if not exists pgcrypto;

-- =============================================================================
-- 1. TABLES
-- =============================================================================

-- Certifications
create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) > 0),
  issuer text not null check (char_length(trim(issuer)) > 0),
  date text not null default '',
  credential_url text not null default '',
  image_url text not null default '',
  category text not null default 'Certification',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Achievements
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) > 0),
  organization text not null check (char_length(trim(organization)) > 0),
  date text not null default '',
  description text not null default '',
  icon text not null default 'trophy',
  credential_url text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) > 0),
  category text not null default 'Backend',
  description text not null default '',
  thumbnail text not null default '',
  thumbnail_alt text not null default '',
  tech text[] not null default '{}',
  live_url text not null default '',
  github_url text not null default '',
  featured boolean not null default false,
  problem text not null default '',
  solution text not null default '',
  features text[] not null default '{}',
  architecture text[] not null default '{}',
  outcome text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Skills
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) > 0),
  category text not null check (char_length(trim(category)) > 0),
  category_subtitle text not null default '',
  icon text not null default 'code',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Helpful indexes for fast ordered public queries
create index if not exists idx_certifications_order on public.certifications (sort_order asc, created_at desc);
create index if not exists idx_achievements_order   on public.achievements   (sort_order asc, created_at desc);
create index if not exists idx_projects_order       on public.projects       (sort_order asc, created_at desc);
create index if not exists idx_skills_order         on public.skills         (sort_order asc, created_at asc);

-- Auto-update `updated_at` timestamp on row edits
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_certifications_updated_at on public.certifications;
create trigger trg_certifications_updated_at
  before update on public.certifications
  for each row execute function public.set_updated_at();

drop trigger if exists trg_achievements_updated_at on public.achievements;
create trigger trg_achievements_updated_at
  before update on public.achievements
  for each row execute function public.set_updated_at();

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

drop trigger if exists trg_skills_updated_at on public.skills;
create trigger trg_skills_updated_at
  before update on public.skills
  for each row execute function public.set_updated_at();

-- =============================================================================
-- 2. ADMIN CHECK HELPER + ROW LEVEL SECURITY (RLS)
-- =============================================================================
-- Enforces at the DATABASE layer that:
--   - Public (anon) and non-admin authenticated users can ONLY SELECT (READ).
--   - ONLY the verified admin email below can INSERT, UPDATE, or DELETE.
-- Never trust frontend checks alone; auth.jwt() is cryptographically signed by Supabase.

create or replace function public.is_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select
    auth.role() = 'authenticated'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'saicharan.chintha2889@gmail.com';
$$;

-- Enable RLS on all 4 tables
alter table public.certifications enable row level security;
alter table public.achievements   enable row level security;
alter table public.projects       enable row level security;
alter table public.skills         enable row level security;

-- Least-privilege SQL grants (RLS still enforces row/admin checks on top)
revoke all on public.certifications, public.achievements, public.projects, public.skills from anon, authenticated;
grant select on public.certifications, public.achievements, public.projects, public.skills to anon, authenticated;
grant insert, update, delete on public.certifications, public.achievements, public.projects, public.skills to authenticated;

-- Drop old policies if re-running this script
drop policy if exists "Public read certifications"  on public.certifications;
drop policy if exists "Admin insert certifications" on public.certifications;
drop policy if exists "Admin update certifications" on public.certifications;
drop policy if exists "Admin delete certifications" on public.certifications;

drop policy if exists "Public read achievements"    on public.achievements;
drop policy if exists "Admin insert achievements"   on public.achievements;
drop policy if exists "Admin update achievements"   on public.achievements;
drop policy if exists "Admin delete achievements"   on public.achievements;

drop policy if exists "Public read projects"        on public.projects;
drop policy if exists "Admin insert projects"       on public.projects;
drop policy if exists "Admin update projects"       on public.projects;
drop policy if exists "Admin delete projects"       on public.projects;

drop policy if exists "Public read skills"          on public.skills;
drop policy if exists "Admin insert skills"         on public.skills;
drop policy if exists "Admin update skills"         on public.skills;
drop policy if exists "Admin delete skills"         on public.skills;

-- Certifications RLS Policies
create policy "Public read certifications"
  on public.certifications for select
  using (true);

create policy "Admin insert certifications"
  on public.certifications for insert
  to authenticated
  with check (public.is_admin());

create policy "Admin update certifications"
  on public.certifications for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin delete certifications"
  on public.certifications for delete
  to authenticated
  using (public.is_admin());

-- Achievements RLS Policies
create policy "Public read achievements"
  on public.achievements for select
  using (true);

create policy "Admin insert achievements"
  on public.achievements for insert
  to authenticated
  with check (public.is_admin());

create policy "Admin update achievements"
  on public.achievements for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin delete achievements"
  on public.achievements for delete
  to authenticated
  using (public.is_admin());

-- Projects RLS Policies
create policy "Public read projects"
  on public.projects for select
  using (true);

create policy "Admin insert projects"
  on public.projects for insert
  to authenticated
  with check (public.is_admin());

create policy "Admin update projects"
  on public.projects for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin delete projects"
  on public.projects for delete
  to authenticated
  using (public.is_admin());

-- Skills RLS Policies
create policy "Public read skills"
  on public.skills for select
  using (true);

create policy "Admin insert skills"
  on public.skills for insert
  to authenticated
  with check (public.is_admin());

create policy "Admin update skills"
  on public.skills for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin delete skills"
  on public.skills for delete
  to authenticated
  using (public.is_admin());

-- =============================================================================
-- 3. IDEMPOTENT SEED DATA (Your Existing Portfolio Content)
-- =============================================================================

-- Seed Projects (3 existing projects)
insert into public.projects (
  title, category, description, thumbnail, thumbnail_alt,
  tech, live_url, github_url, featured,
  problem, solution, features, architecture, outcome, sort_order
)
select * from (
  values
    (
      'Skill Intelligence & Learning Platform (SIH26101)',
      'Backend',
      'Backend-driven skill intelligence and learning path platform engineered during the Smart India Hackathon internal round at K L University.',
      'images/projects/sih26101.svg',
      'Skill Intelligence & Learning Platform architecture showing Spring Boot REST APIs, layered services, and relational persistence',
      array['Java', 'Spring Boot', 'PostgreSQL', 'MySQL', 'REST APIs'],
      '',
      'https://github.com/SCChintha',
      true,
      'Learners and academic teams lacked a structured backend system capable of tracking individual competencies, mapping skill gaps, and orchestrating guided learning path workflows cleanly.',
      'Built modular RESTful backend services using Java and Spring Boot following a clean Controller-Service-Repository architecture backed by structured relational storage.',
      array[
        'User & Skill Management APIs handling learner profiles and competency tracking',
        'Structured learning path workflows and progress record endpoints',
        'Input validation and consistent error-handling across REST controllers',
        'Relational schema engineered for reliable queries across users and skills'
      ],
      array[
        'REST Controller layer exposes typed endpoints for learner profiles and skill paths',
        'Service layer encapsulates business rules, validation, and learning progress updates',
        'Repository layer manages relational persistence in PostgreSQL / MySQL',
        'Developed collaboratively within a 6-member engineering team using Git workflows'
      ],
      'Delivered a modular, maintainable Spring Boot backend prototype presented in the Smart India Hackathon (SIH26101) internal round at K L University.',
      1
    ),
    (
      'Automated Student Attendance & Analytics System (SIH25016)',
      'Backend',
      'Institutional attendance tracking and administrative analytics platform built for the Government of Punjab problem statement in SIH.',
      'images/projects/sih25016.svg',
      'Automated Student Attendance Monitoring & Analytics System showing ingestion APIs, MySQL schema, and analytics dashboard flow',
      array['Java', 'Spring Boot', 'MySQL', 'REST APIs'],
      '',
      'https://github.com/SCChintha',
      true,
      'Large educational institutions needed a dependable way to automate student attendance ingestion and surface timely attendance analytics for administrators.',
      'Led backend architecture and team coordination to build Spring Boot REST services and a normalized MySQL data model for attendance capture and reporting.',
      array[
        'Automated attendance ingestion endpoints built with Java and Spring Boot',
        'Administrative analytics & monitoring REST APIs for course-level reporting',
        'Normalized MySQL schema storing student, course, and session attendance logs',
        'Coordinated Git branching, pull requests, and integration across the team'
      ],
      array[
        'Spring Boot API layer validates incoming attendance batches and reporting queries',
        'Service layer aggregates attendance percentages and threshold alerts',
        'MySQL relational tables index student, course, and timestamp records cleanly',
        'Structured repository workflow coordinated as Team Lead & Backend Developer'
      ],
      'Selected for and presented at the Smart India Hackathon (SIH25016) internal round at K L University with end-to-end attendance ingestion and analytics reporting.',
      2
    ),
    (
      'Indian Constitution Awareness Web Application',
      'Web',
      'Interactive civic-tech educational platform presenting constitutional articles, fundamental rights, and duties built during a college hackathon.',
      'images/projects/constitution.svg',
      'Indian Constitution Awareness Web Application showing interactive constitutional articles UI connected to Spring Boot REST services',
      array['Java', 'Spring Boot', 'MySQL', 'HTML5', 'CSS3', 'REST APIs'],
      '',
      'https://github.com/SCChintha',
      true,
      'Exploring constitutional articles, fundamental rights, and civic duties often feels dense when presented as static text documents rather than searchable interactive views.',
      'Built a full-stack educational web application pairing a clean, responsive HTML5/CSS3 interface with Spring Boot REST APIs and MySQL content storage.',
      array[
        'Interactive, responsive frontend organizing constitutional articles, rights, and duties',
        'Spring Boot REST API layer serving structured civic content and user interactions',
        'MySQL database integration for persistent educational content and records',
        'Rapid end-to-end hackathon prototyping and full-stack integration'
      ],
      array[
        'Responsive HTML5 & CSS3 views present categorized constitutional sections',
        'RESTful Spring Boot backend serves filtered articles, rights, and quiz/interaction data',
        'MySQL database stores structured civic topics and platform interaction records',
        'Clean API contract connecting frontend navigation directly to backend persistence'
      ],
      'Shipped a working full-stack civic education platform within hackathon time constraints at K L University, demonstrating end-to-end Java backend and web integration.',
      3
    )
) as v(
  title, category, description, thumbnail, thumbnail_alt,
  tech, live_url, github_url, featured,
  problem, solution, features, architecture, outcome, sort_order
)
where not exists (
  select 1 from public.projects p where p.title = v.title
);

-- Seed Achievements (3 existing milestones)
insert into public.achievements (title, organization, date, description, icon, credential_url, sort_order)
select * from (
  values
    (
      '200+ Algorithmic Problems Solved (Java)',
      'LeetCode',
      'Ongoing',
      'Consistent DSA practice across Arrays, Strings, HashMaps, Trees, Heaps, Sliding Window, Two Pointers, Backtracking, and Dynamic Programming.',
      'code',
      'https://leetcode.com/',
      1
    ),
    (
      'CodeChef 2-Star Competitive Programmer',
      'CodeChef',
      'Verified Rating',
      'Evaluates constraints, edge cases, and time/space complexity optimization under timed contest environments.',
      'star',
      'https://www.codechef.com/',
      2
    ),
    (
      'Cloud Native Application Engineering & DevOps Specialization',
      'Koneru Lakshmaiah Education Foundation (KLEF)',
      '2024 – 2028',
      'Pursuing B.Tech. CSE with 9.38 / 10 CGPA and Honors in Embedded Systems & Edge Intelligence.',
      'award',
      '',
      3
    )
) as v(title, organization, date, description, icon, credential_url, sort_order)
where not exists (
  select 1 from public.achievements a where a.title = v.title
);

-- Seed Skills (all 5 categories, 31 skills)
insert into public.skills (name, category, category_subtitle, icon, sort_order)
select * from (
  values
    -- Languages
    ('Java (Primary)',              'Languages',                'Core programming & query languages',          'coffee',   10),
    ('C',                           'Languages',                'Core programming & query languages',          'binary',   11),
    ('Python',                      'Languages',                'Core programming & query languages',          'cpu',      12),
    ('JavaScript',                  'Languages',                'Core programming & query languages',          'terminal', 13),
    ('SQL',                         'Languages',                'Core programming & query languages',          'database', 14),
    ('HTML5 & CSS3',                'Languages',                'Core programming & query languages',          'layout',   15),
    -- Backend & AI Engineering
    ('Spring Boot',                 'Backend & AI Engineering', 'APIs, microservices, persistence & Spring AI','server',   20),
    ('Microservices & OpenFeign',   'Backend & AI Engineering', 'APIs, microservices, persistence & Spring AI','network',  21),
    ('Spring Data JPA & Hibernate', 'Backend & AI Engineering', 'APIs, microservices, persistence & Spring AI','layers',   22),
    ('Spring AI (RAG & LLMs)',      'Backend & AI Engineering', 'APIs, microservices, persistence & Spring AI','sparkles', 23),
    ('RESTful APIs & Gateway',      'Backend & AI Engineering', 'APIs, microservices, persistence & Spring AI','globe',    24),
    ('Node.js',                     'Backend & AI Engineering', 'APIs, microservices, persistence & Spring AI','rocket',   25),
    -- Frontend
    ('React',                       'Frontend',                 'Modern responsive web interfaces',            'atom',     30),
    ('Vite',                        'Frontend',                 'Modern responsive web interfaces',            'zap',      31),
    ('Tailwind CSS',                'Frontend',                 'Modern responsive web interfaces',            'palette',  32),
    ('HTML5',                       'Frontend',                 'Modern responsive web interfaces',            'code',     33),
    ('CSS3',                        'Frontend',                 'Modern responsive web interfaces',            'layout',   34),
    ('Responsive Design',           'Frontend',                 'Modern responsive web interfaces',            'globe',    35),
    -- Cloud / DevOps
    ('AWS (EC2)',                   'Cloud / DevOps',           'Cloud platforms, containers & CI/CD',         'cloud',    40),
    ('Microsoft Azure',             'Cloud / DevOps',           'Cloud platforms, containers & CI/CD',         'cloud',    41),
    ('Docker',                      'Cloud / DevOps',           'Cloud platforms, containers & CI/CD',         'box',      42),
    ('Kubernetes',                  'Cloud / DevOps',           'Cloud platforms, containers & CI/CD',         'boxes',    43),
    ('GitHub Actions',              'Cloud / DevOps',           'Cloud platforms, containers & CI/CD',         'workflow', 44),
    ('Linux',                       'Cloud / DevOps',           'Cloud platforms, containers & CI/CD',         'terminal', 45),
    -- Databases & Tools
    ('MySQL',                       'Databases & Tools',        'Data stores, vector search & dev workflow',   'database', 50),
    ('PostgreSQL & pgvector',       'Databases & Tools',        'Data stores, vector search & dev workflow',   'database', 51),
    ('SQL Server',                  'Databases & Tools',        'Data stores, vector search & dev workflow',   'server',   52),
    ('Maven',                       'Databases & Tools',        'Data stores, vector search & dev workflow',   'blocks',   53),
    ('Postman',                     'Databases & Tools',        'Data stores, vector search & dev workflow',   'send',     54),
    ('Git & GitHub',                'Databases & Tools',        'Data stores, vector search & dev workflow',   'git',      55),
    ('Ollama (Local LLMs)',         'Databases & Tools',        'Data stores, vector search & dev workflow',   'cpu',      56)
) as v(name, category, category_subtitle, icon, sort_order)
where not exists (
  select 1 from public.skills s where s.name = v.name and s.category = v.category
);

-- =============================================================================
-- 3B. CONTACT MESSAGES TABLE (Public INSERT only; Admin SELECT/UPDATE/DELETE)
-- =============================================================================

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  email text not null check (
    char_length(trim(email)) between 5 and 254
    and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  ),
  subject text not null default '' check (char_length(subject) <= 200),
  message text not null check (char_length(trim(message)) between 10 and 4000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_messages_created_at on public.messages (created_at desc);

alter table public.messages enable row level security;

revoke all on public.messages from anon, authenticated;
grant insert (name, email, subject, message) on public.messages to anon, authenticated;
grant select, update, delete on public.messages to authenticated;

drop policy if exists "Public insert messages" on public.messages;
drop policy if exists "Admin read messages"    on public.messages;
drop policy if exists "Admin update messages"  on public.messages;
drop policy if exists "Admin delete messages"  on public.messages;

create policy "Public insert messages"
  on public.messages for insert
  to anon, authenticated
  with check (is_read = false);

create policy "Admin read messages"
  on public.messages for select
  to authenticated
  using (public.is_admin());

create policy "Admin update messages"
  on public.messages for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin delete messages"
  on public.messages for delete
  to authenticated
  using (public.is_admin());

-- =============================================================================
-- 4. QUICK VERIFICATION (check counts after running)
-- =============================================================================
select 'projects'       as table_name, count(*) as rows from public.projects
union all
select 'achievements',  count(*) from public.achievements
union all
select 'certifications',count(*) from public.certifications
union all
select 'skills',        count(*) from public.skills
union all
select 'messages',      count(*) from public.messages;
