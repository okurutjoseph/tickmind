-- Refer & Earn: per-user code, who-referred-whom, earnings and cash-out requests.
-- Earnings rows are meant to be written by the payments webhook (service role) when a referred user pays.

create or replace function public.gen_referral_code()
returns text
language plpgsql
volatile
set search_path = ''
as $$
declare
  chars text := 'abcdefghjkmnpqrstuvwxyz23456789';
  code  text;
  i     int;
begin
  loop
    code := '';
    for i in 1..7 loop
      code := code || substr(chars, 1 + floor(random() * length(chars))::int, 1);
    end loop;
    exit when not exists (select 1 from public.profiles where referral_code = code);
  end loop;
  return code;
end;
$$;

-- Add the columns WITHOUT a default first: a default that reads public.profiles would make Postgres
-- query the table while it is being rewritten ("could not read blocks" error).
alter table public.profiles
  add column if not exists referral_code text,
  add column if not exists referred_by uuid references public.profiles (id) on delete set null;

-- Backfill existing users one row at a time so each new code sees the ones already assigned.
do $$
declare r record;
begin
  for r in select id from public.profiles where referral_code is null loop
    update public.profiles set referral_code = public.gen_referral_code() where id = r.id;
  end loop;
end;
$$;

-- Now that every row has a code, enforce it and give new rows one automatically.
alter table public.profiles alter column referral_code set default public.gen_referral_code();
alter table public.profiles alter column referral_code set not null;
create unique index if not exists profiles_referral_code_key on public.profiles (referral_code);

-- Signup trigger now also records who referred the new user (metadata "ref" = a referral code).
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, phone, phone_country, referred_by)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'phone',
    new.raw_user_meta_data ->> 'phone_country',
    (select id from public.profiles
      where referral_code = lower(new.raw_user_meta_data ->> 'ref')
        and id <> new.id)
  );
  return new;
end;
$$;

-- Users must not edit their own role, plan, referral code or referrer.
create or replace function public.guard_profile_columns()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  if (new.role is distinct from old.role
      or new.plan is distinct from old.plan
      or new.id is distinct from old.id
      or new.referral_code is distinct from old.referral_code
      or new.referred_by is distinct from old.referred_by)
     and (select auth.uid()) is not null
     and not public.is_admin() then
    raise exception 'Only an admin can change role, plan or referral fields';
  end if;
  return new;
end;
$$;

create table if not exists public.referral_earnings (
  id          bigint generated always as identity primary key,
  referrer_id uuid not null references public.profiles (id) on delete cascade,
  referred_id uuid references public.profiles (id) on delete set null,
  amount_usd  numeric(10, 2) not null check (amount_usd > 0),
  note        text,
  created_at  timestamptz not null default now()
);

create table if not exists public.referral_payouts (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  amount_usd numeric(10, 2) not null check (amount_usd > 0),
  method     text not null check (method in ('mobile_money', 'usdt', 'free_months')),
  status     text not null default 'pending' check (status in ('pending', 'paid', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.referral_earnings enable row level security;
alter table public.referral_payouts enable row level security;

drop policy if exists "read own earnings or admin" on public.referral_earnings;
create policy "read own earnings or admin" on public.referral_earnings
  for select to authenticated using (referrer_id = (select auth.uid()) or public.is_admin());
drop policy if exists "read own payouts or admin" on public.referral_payouts;
create policy "read own payouts or admin" on public.referral_payouts
  for select to authenticated using (user_id = (select auth.uid()) or public.is_admin());
drop policy if exists "admin updates payouts" on public.referral_payouts;
create policy "admin updates payouts" on public.referral_payouts
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

revoke all on public.referral_earnings, public.referral_payouts from anon, authenticated;
grant select on public.referral_earnings, public.referral_payouts to authenticated;
grant update on public.referral_payouts to authenticated; -- limited by the admin-only policy above

-- Numbers for the Refer & Earn screen.
create or replace function public.get_referral_stats()
returns table (code text, referred int, subscribed int, earned numeric, available numeric)
language sql
stable
security definer
set search_path = ''
as $$
  select
    p.referral_code,
    (select count(*)::int from public.profiles r where r.referred_by = p.id),
    (select count(*)::int from public.profiles r where r.referred_by = p.id and r.plan <> 'free'),
    coalesce((select sum(e.amount_usd) from public.referral_earnings e where e.referrer_id = p.id), 0),
    coalesce((select sum(e.amount_usd) from public.referral_earnings e where e.referrer_id = p.id), 0)
      - coalesce((select sum(x.amount_usd) from public.referral_payouts x
                  where x.user_id = p.id and x.status <> 'rejected'), 0)
  from public.profiles p
  where p.id = (select auth.uid());
$$;

-- Request a cash-out of the whole available balance (minimum $10).
create or replace function public.request_cashout(method text)
returns numeric
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
  bal numeric;
begin
  if uid is null then raise exception 'Not signed in'; end if;
  perform 1 from public.profiles where id = uid for update; -- serialise concurrent requests
  select available into bal from public.get_referral_stats();
  if bal is null or bal < 10 then raise exception 'Minimum cashout is $10'; end if;
  insert into public.referral_payouts (user_id, amount_usd, method) values (uid, bal, method);
  return bal;
end;
$$;

revoke all on function public.get_referral_stats() from public, anon;
revoke all on function public.request_cashout(text) from public, anon;
grant execute on function public.get_referral_stats() to authenticated;
grant execute on function public.request_cashout(text) to authenticated;
