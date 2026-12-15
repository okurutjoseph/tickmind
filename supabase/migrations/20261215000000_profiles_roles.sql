-- Profiles with role (what you may manage) and plan (what you get), kept separate.
--   role: 'member' | 'admin'
--   plan: 'free' | 'starter' | 'pro' | 'auto'   (matches src/data/plans.ts ids)

create type public.user_role as enum ('member', 'admin');
create type public.user_plan as enum ('free', 'starter', 'pro', 'auto');

create table public.profiles (
  id            uuid primary key references auth.users (id) on delete cascade,
  email         text,
  phone         text,
  phone_country text,
  role          public.user_role not null default 'member',
  plan          public.user_plan not null default 'free',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- Is the current session an admin? SECURITY DEFINER so policies on profiles can call it without recursing.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles where id = (select auth.uid()) and role = 'admin'
  );
$$;

-- New signups always get role 'member' / plan 'free'. Role is NEVER read from client-supplied metadata.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, phone, phone_country)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'phone',
    new.raw_user_meta_data ->> 'phone_country'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Only admins (or the dashboard / service role, where auth.uid() is null) may change role or plan.
create or replace function public.guard_profile_columns()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  if (new.role is distinct from old.role or new.plan is distinct from old.plan
      or new.id is distinct from old.id)
     and (select auth.uid()) is not null
     and not public.is_admin() then
    raise exception 'Only an admin can change role or plan';
  end if;
  return new;
end;
$$;

create trigger profiles_guard
  before update on public.profiles
  for each row execute function public.guard_profile_columns();

-- Row Level Security
alter table public.profiles enable row level security;

create policy "read own profile or admin"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or public.is_admin());

create policy "update own profile"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy "admin updates any profile"
  on public.profiles for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- No insert/delete policies: rows are created by the trigger and removed with the auth user.
revoke all on public.profiles from anon, authenticated;
grant select, update on public.profiles to authenticated;

-- Backfill profiles for accounts that existed before this migration.
insert into public.profiles (id, email, phone, phone_country)
select id, email, raw_user_meta_data ->> 'phone', raw_user_meta_data ->> 'phone_country'
from auth.users
on conflict (id) do nothing;

-- Make yourself the first admin (run once in the SQL editor, with your own email):
-- update public.profiles set role = 'admin' where email = 'you@example.com';
