# Deeply Well Daughters, LLC

Landing page for Deeply Well Daughters, LLC in Charlotte, North Carolina. The house presents Say Grace | A Long Table Dinner and Summer Salons. The waitlist is for Say Grace | A Long Table Dinner only. Joining the waitlist records a Founding Member.

## Local development

```bash
npm install
env -u DATABASE_URL npm run dev
```

The form saves to a local database when `DATABASE_URL` is unset. The private signup list lives at `/signups`.

## Published app

The published app stores signups in Postgres. `/signups` stays locked until `SIGNUPS_ACCESS_TOKEN` is set.

## Vercel

`npm run build` succeeds with no database attached. The build runs `scripts/migrate.mjs`, which exits cleanly when `DATABASE_URL` is unset.

For durable waitlist signups in production, attach a Postgres database and set:

- `DATABASE_URL` — required. Postgres connection string used by `/api/waitlist` and `/signups`.
- `DATABASE_URL_UNPOOLED` — optional. Direct (unpooled) Postgres URL used by migrations when present; otherwise migrations use `DATABASE_URL`.
- `SIGNUPS_ACCESS_TOKEN` — required to unlock `/signups`.

Without `DATABASE_URL`, production falls back to in-memory PGlite, which does not persist across Vercel serverless invocations.
