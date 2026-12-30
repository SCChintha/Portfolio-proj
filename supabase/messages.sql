-- =============================================================================
-- Portfolio Contact Messages Table + Strict Row Level Security (RLS)
-- =============================================================================
-- Run this once in Supabase -> SQL Editor -> New query -> Run.
-- Security guarantees:
--   - Anyone (public visitors) can ONLY INSERT a new message (name/email/subject/message).
--   - Nobody publicly can SELECT, UPDATE, or DELETE messages.
--   - Only your verified admin email (public.is_admin()) can read, mark read/unread, or delete.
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

-- Least-privilege column-scoped grants:
-- Public visitors cannot spoof `id`, `is_read`, or `created_at`, and cannot read any rows.
revoke all on public.messages from anon, authenticated;
grant insert (name, email, subject, message) on public.messages to anon, authenticated;
grant select, update, delete on public.messages to authenticated;

drop policy if exists "Public insert messages" on public.messages;
drop policy if exists "Admin read messages"    on public.messages;
drop policy if exists "Admin update messages"  on public.messages;
drop policy if exists "Admin delete messages"  on public.messages;

-- Anyone can submit a new unread message
create policy "Public insert messages"
  on public.messages for insert
  to anon, authenticated
  with check (is_read = false);

-- Only Admin can read submitted messages
create policy "Admin read messages"
  on public.messages for select
  to authenticated
  using (public.is_admin());

-- Only Admin can mark messages as read / unread
create policy "Admin update messages"
  on public.messages for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Only Admin can delete messages
create policy "Admin delete messages"
  on public.messages for delete
  to authenticated
  using (public.is_admin());

-- Quick check
select 'messages' as table_name, count(*) as rows from public.messages;
