-- Korea.exe: table for the travel plans.
-- Run this once in Supabase: Dashboard > SQL Editor > New query > paste > Run.
--
-- Each logged-in user has exactly one row with their own plans. Row Level
-- Security makes sure a user can only read and change their own row; without
-- logging in nothing can be read.

create table if not exists public.korea_plans (
    user_id    uuid primary key default auth.uid() references auth.users (id) on delete cascade,
    content    text not null default '',
    updated_at timestamptz not null default now()
);

alter table public.korea_plans enable row level security;

-- Logged-in users may use the table (the policies below limit them to their
-- own row). Anonymous visitors get no access at all.
grant select, insert, update on public.korea_plans to authenticated;
revoke all on public.korea_plans from anon;

drop policy if exists "Read own plans" on public.korea_plans;
create policy "Read own plans" on public.korea_plans
    for select to authenticated
    using ((select auth.uid()) = user_id);

drop policy if exists "Create own plans" on public.korea_plans;
create policy "Create own plans" on public.korea_plans
    for insert to authenticated
    with check ((select auth.uid()) = user_id);

drop policy if exists "Update own plans" on public.korea_plans;
create policy "Update own plans" on public.korea_plans
    for update to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

-- Keep updated_at current on every save
create or replace function public.korea_plans_touch()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

drop trigger if exists korea_plans_touch on public.korea_plans;
create trigger korea_plans_touch
    before update on public.korea_plans
    for each row execute function public.korea_plans_touch();
