# Tickmind AI (rebuild)

A static rebuild of the Tickmind AI signals app: Login, Signals (home), Analyze, News, History, Profile and Settings, built with Next.js (App Router) and Tailwind CSS. Auth and data use [Supabase](https://supabase.com).

## Getting started

```
pnpm install
cp .env.example .env      # then fill in the two Supabase values (see below)
pnpm dev                  # http://localhost:3000
```

Signed-out visitors are redirected to `/login`.

## Supabase setup

### 1. Environment variables

Create a Supabase project, then copy these from **Project Settings → API** into `.env` (never commit this file; it is git-ignored):

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL, e.g. `https://xxxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | The publishable (anon) key |

These are readable in the browser, so only ever use the **publishable** key here, never the secret / service-role key. The client lives in `src/lib/supabase.ts`.

### 2. Run the database migration

In the Supabase dashboard open **SQL Editor**, paste the contents of `supabase/migrations/20261215000000_profiles_roles.sql` and run it. It creates the `profiles` table, the signup trigger and the Row Level Security policies.

Prefer the command line? Use the Supabase CLI instead (next section).

### 3. Make yourself the first admin

After you have signed up in the app, run this once in the SQL Editor with your own email:

```sql
update public.profiles set role = 'admin' where email = 'you@example.com';
```

### 4. Auth settings (Authentication → URL Configuration)

- **Site URL:** your site's address (`http://localhost:3000` for local dev).
- **Redirect URLs:** add `<site>/login` so password-reset links return to the app.
- If **Confirm email** is on (Authentication → Providers → Email), new users must click the email link before they can log in.

## Supabase CLI: log in, link the project, push migrations

Use the CLI to keep the database in sync with the files in `supabase/migrations/`. Run it with `pnpm dlx` (nothing to install):

```
# 1. Log in (opens the browser to authorize; or set SUPABASE_ACCESS_TOKEN)
pnpm dlx supabase login

# 2. One-time: create supabase/config.toml (safe to run; keeps existing migrations)
pnpm dlx supabase init

# 3. Link this folder to your hosted project
pnpm dlx supabase link --project-ref <project-ref>

# 4. Push the migrations in supabase/migrations/ to the linked database
pnpm dlx supabase db push
```

- **Project ref:** the part of your project URL before `.supabase.co` (`https://<project-ref>.supabase.co`), also shown under Project Settings → General.
- **Database password:** `link` and `db push` ask for it. It's the password you set when creating the project; reset it under Project Settings → Database if you've lost it.
- **Preview first:** `pnpm dlx supabase db push --dry-run` lists what would be applied without changing anything.
- **Check status:** `pnpm dlx supabase migration list` shows which migrations are applied locally vs. on the remote database.
- **New migration:** `pnpm dlx supabase migration new <name>` creates a timestamped file in `supabase/migrations/`; write your SQL in it and push again. Never edit a migration that has already been pushed — add a new one.
- **Already ran the SQL by hand?** Pushing the same migration would fail with "already exists". Mark it as applied instead: `pnpm dlx supabase migration repair --status applied 20261215000000`.

The CLI only touches the database schema. Your `.env` values and the first-admin `update` statement (step 3 above) are still done separately.

## Settings features: what each one needs

| Settings row | Needs |
|---|---|
| Account information | Both migrations in `supabase/migrations/` pushed (the second adds `profiles.full_name`). Changing the email sends a confirmation link to the new address. |
| Verify your number | An SMS provider under Supabase **Authentication → Providers → Phone** (Twilio, MessageBird, etc.). Without one, "Send code" shows the provider's error. |
| Password | Nothing extra. The current password is re-checked before it is changed. |
| Push notifications | Browser permission only. This turns on notifications and sends a test alert from `public/sw.js`. Pushing real signals from the server (Web Push + VAPID keys) is not built yet. |
| Help & support (AI chat) | Deploy the edge function: `pnpm dlx supabase secrets set ANTHROPIC_API_KEY=sk-ant-...` then `pnpm dlx supabase functions deploy support-chat`. Only signed-in users can call it. |
| Refer & Earn (`/refer`) | The third migration, `20261215000200_referrals.sql`. Set `NEXT_PUBLIC_SITE_URL` so links show your real domain. Earnings rows must be inserted by your payments webhook (20% of each payment a referred user makes) into `referral_earnings`; until then every balance is $0. |
| Talk to a human | Set `NEXT_PUBLIC_SUPPORT_EMAIL` in `.env` (opens the user's email app). |

## Roles and plans

Two independent columns on `profiles`:

| Column | Values | Meaning |
|---|---|---|
| `role` | `member`, `admin` | What you may manage. Everyone who signs up is a `member`. |
| `plan` | `free`, `starter`, `pro`, `auto` (shown as Free, Starter, Pro, Auto-Pilot) | What signals and tools you get. Everyone starts on `free`. |

Only an admin can change someone's `role` or `plan` (enforced by a database trigger and RLS, not just the UI). To change a plan by hand:

```sql
update public.profiles set plan = 'pro' where email = 'someone@example.com';
```

In code, use `useProfile()` from `src/lib/useProfile.ts` (`{ profile, loading, isAdmin, plan }`) and `hasPlan(plan, "pro")` from `src/lib/profile.ts`.

## Build

```
pnpm build
```

This writes static files to `out/` — `out/index.html` for the home page and `out/<route>/index.html` for each other page. The app is a static export, so there is no server: redirects and access checks run in the browser, and real data protection comes from Supabase Row Level Security.

## Serve

Serve the `out/` folder with any static web server, for example:

```
pnpm dlx serve out
```

Opening `out/index.html` directly from disk will not work correctly (the app needs to be served over HTTP), so always use a static server. The `NEXT_PUBLIC_*` variables are baked in at build time, so set them before running `pnpm build`.
