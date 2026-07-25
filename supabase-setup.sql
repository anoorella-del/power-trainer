-- ============================================================
-- 48 Laws of Power — Supabase setup
-- Run this once in your Supabase project: SQL Editor → New query → paste → Run.
-- It creates the progress table, locks it down so each user can only read/write
-- their own row, and enables realtime cross-device sync.
-- ============================================================

create table if not exists public.laws_progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb       not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.laws_progress enable row level security;

-- Each signed-in user can only see and change their own row.
drop policy if exists "own row select" on public.laws_progress;
create policy "own row select" on public.laws_progress
  for select using (auth.uid() = user_id);

drop policy if exists "own row insert" on public.laws_progress;
create policy "own row insert" on public.laws_progress
  for insert with check (auth.uid() = user_id);

drop policy if exists "own row update" on public.laws_progress;
create policy "own row update" on public.laws_progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Optional: live updates across devices (safe to run once; ignore "already member").
alter publication supabase_realtime add table public.laws_progress;
