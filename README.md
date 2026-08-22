# VIS Pharma Compass

VIS Pharma Compass is an early-stage pharmaceutical-expenditure governance platform for Italian hospitals. This repository currently contains the public product page, Supabase-backed authentication flows, and an authenticated dashboard prototype.

## Local development

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Copy `.env.example` to `.env.local` and add the Supabase project URL and publishable key.

3. Start the app:

   ```bash
   pnpm dev
   ```

The site runs at `http://localhost:3000`.

## Quality checks

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Deployment

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for the Supabase, Vercel, authentication, and custom-domain setup checklist.

## Current scope

- Responsive product landing page
- Sign in, sign up, email confirmation, forgotten-password, and password-reset flows
- Supabase SSR session handling and protected dashboard routing
- Initial `profiles` table, trigger, and row-level security migration
- Clearly labelled dashboard prototype, ready for source integrations and real hospital data
