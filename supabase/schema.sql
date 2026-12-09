-- Spark Academy database setup
-- Paste this whole file into Supabase > SQL Editor > New query, then press Run.
-- Safe to run again later; it will not delete anything.

-- 1. One row per student: their plan (free or premium) and their Stripe customer id.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  plan text not null default 'free' check (plan in ('free', 'premium')),
  stripe_customer_id text unique,
  created_at timestamptz not null default now()
);

-- 2. How many Sparky questions each student asked each day.
create table if not exists public.usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  count int not null default 0,
  primary key (user_id, day)
);

-- 3. Security: students can READ their own rows, but nobody can change a plan
--    from the website. Only the helper (with the secret service key) can.
alter table public.profiles enable row level security;
alter table public.usage enable row level security;

drop policy if exists "read own profile" on public.profiles;
create policy "read own profile" on public.profiles for select using (auth.uid() = id);

drop policy if exists "read own usage" on public.usage;
create policy "read own usage" on public.usage for select using (auth.uid() = user_id);

-- 4. Every new sign-up automatically gets a free profile.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 5. Count one question. Returns the new count, or -1 if today's limit is reached.
create or replace function public.use_question(uid uuid, max_per_day int)
returns int language plpgsql security definer set search_path = public as $$
declare c int;
begin
  insert into public.usage (user_id, day, count) values (uid, current_date, 1)
  on conflict (user_id, day) do update set count = usage.count + 1
    where usage.count < max_per_day
  returning count into c;
  return coalesce(c, -1);
end;
$$;

-- 6. Give a question back if the AI was too busy to answer.
create or replace function public.refund_question(uid uuid)
returns void language sql security definer set search_path = public as $$
  update public.usage set count = greatest(count - 1, 0)
  where user_id = uid and day = current_date;
$$;

-- Only the helper may call the counters, never the website.
revoke execute on function public.use_question(uuid, int) from public, anon, authenticated;
revoke execute on function public.refund_question(uuid) from public, anon, authenticated;

-- 7. Profiles for anyone who signed up before this script ran.
insert into public.profiles (id, email)
select id, email from auth.users
on conflict (id) do nothing;
