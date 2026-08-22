# VIS deployment and authentication setup

## Target architecture

- Application: Next.js 16 App Router
- Hosting: existing Vercel project `viscompass-217a`
- Authentication/database: Supabase, EU region
- Prototype domain: `eurekene.com`
- Auth model: email/password, email confirmation, reset flow, cookie-based SSR sessions

## 1. Create the Supabase project

Recommended settings:

- Project name: `vis-pharma-compass`
- Region: an EU region close to the Italian users (Frankfurt is a sensible default)
- Database password: generate a unique value and store it in a password manager; never commit it

After creation, open **Connect** and obtain:

- Project URL
- Publishable key

Run `supabase/migrations/202608220001_initial_auth.sql` in the SQL editor. This creates the authenticated `profiles` table, insert trigger and row-level security policies.

## 2. Configure Supabase authentication

In **Authentication → URL Configuration** set:

- Site URL: `https://eurekene.com`
- Redirect URLs:
  - `http://localhost:3000/**`
  - `https://eurekene.com/**`
  - `https://www.eurekene.com/**`
  - the exact Vercel preview wildcard shown for the Vercel account/team

Keep email/password enabled. For prototype testing, the default Supabase mailer is sufficient; configure a production SMTP provider before inviting real external users.

## 3. Configure local development

Copy `.env.example` to `.env.local` and set:

```text
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Then run:

```bash
pnpm install
pnpm dev
```

## 4. Connect the existing Vercel project

Connect `https://github.com/Lufemos/vis` to Vercel project `viscompass-217a` and use `main` as the production branch.

Add these variables for Production, Preview and Development:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Set `NEXT_PUBLIC_SITE_URL=https://eurekene.com` for Production. Preview can rely on `NEXT_PUBLIC_VERCEL_URL` in the application helper.

Do not add the database password or Supabase secret/service-role key to this client application.

## 5. Attach the domain

In the Vercel project, add both:

- `eurekene.com` as the production domain
- `www.eurekene.com` redirected to `eurekene.com`

Vercel will display the exact A/CNAME or nameserver records. Apply those records at the domain's current DNS provider and preserve any existing MX/TXT records used for email. Wait for DNS verification and automatic SSL issuance.

## 6. Acceptance test

1. Landing page loads over HTTPS on the Vercel URL and custom domain.
2. Sign-up creates a Supabase Auth user and `public.profiles` row.
3. Confirmation email returns to `/auth/confirm` and then `/dashboard`.
4. Signed-out visitors cannot open `/dashboard`.
5. Sign-in, sign-out, forgot-password and update-password flows work.
6. No Supabase secret/service-role key is present in browser code or Vercel public variables.
