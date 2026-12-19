-- Korea.exe: one shared trip for every account.
-- Run this in Supabase: Dashboard > SQL Editor > New query > paste > Run.
-- It is safe to run again.
--
-- Everyone who can log in reads and edits the same plans. Only people you
-- add under Authentication > Users can log in, as long as "Allow new users
-- to sign up" stays OFF. Visitors who are not logged in cannot read anything.

create table if not exists public.korea_trip (
    id               int primary key default 1 check (id = 1),  -- exactly one shared row
    content          text not null default '',
    updated_at       timestamptz not null default now(),
    updated_by_email text
);

alter table public.korea_trip enable row level security;

grant select, insert, update on public.korea_trip to authenticated;
revoke all on public.korea_trip from anon;

drop policy if exists "Logged-in users read the trip" on public.korea_trip;
create policy "Logged-in users read the trip" on public.korea_trip
    for select to authenticated
    using (true);

drop policy if exists "Logged-in users create the trip" on public.korea_trip;
create policy "Logged-in users create the trip" on public.korea_trip
    for insert to authenticated
    with check (true);

drop policy if exists "Logged-in users update the trip" on public.korea_trip;
create policy "Logged-in users update the trip" on public.korea_trip
    for update to authenticated
    using (true)
    with check (true);

-- The server records when and by whom the trip was last saved
create or replace function public.korea_trip_touch()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
    new.updated_at = now();
    new.updated_by_email = auth.jwt() ->> 'email';
    return new;
end;
$$;

drop trigger if exists korea_trip_touch on public.korea_trip;
create trigger korea_trip_touch
    before insert or update on public.korea_trip
    for each row execute function public.korea_trip_touch();

-- One-time move: copy the most recently saved personal plans (from the
-- earlier per-account version of Korea.exe) into the shared trip.
do $$
begin
    if to_regclass('public.korea_plans') is not null then
        insert into public.korea_trip (id, content)
        select 1, content
        from public.korea_plans
        order by updated_at desc
        limit 1
        on conflict (id) do nothing;
    end if;
end;
$$;
