# polyflow-site

Marketing site for Polyflow's evaluation-as-a-service: independent benchmarks of speech and
language AI for under-resourced languages, Haitian Creole first.

See `CLAUDE.md` for stack and rules, and `docs/landing-spec.md` for content and design tokens.

## Setup

```bash
npm install
cp .env.example .env.local
# fill in .env.local: BOOKING_URL, RESEND_API_KEY, NOTIFY_EMAIL
npm run dev
```

## Scripts

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run lint` — ESLint

## Forms

The contact form and the speaker/reviewer sign-up form both post to `app/api/forms/route.ts`,
which validates with Zod and emails the submission via Resend to `NOTIFY_EMAIL`. The email is
the stored record — there is no database.
