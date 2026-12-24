-- Beauty Call event enquiries
-- Run this in the Supabase SQL Editor.

create table if not exists public.event_enquiries (
  id uuid primary key default gen_random_uuid(),
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  created_at timestamptz not null default now()
);

alter table public.event_enquiries enable row level security;

drop policy if exists "Public can submit event enquiries" on public.event_enquiries;
create policy "Public can submit event enquiries"
  on public.event_enquiries
  for insert
  to anon, authenticated
  with check (jsonb_typeof(payload) = 'object');

revoke all on public.event_enquiries from anon, authenticated;
grant insert on public.event_enquiries to anon, authenticated;
