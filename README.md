# X-Streamify — Redesign

A rebuild of the X-Streamify marketing site as a Next.js 14 (App Router) app, written in
TypeScript and styled with Tailwind CSS. Includes a small Node.js backend (a Next.js API route)
that powers the "Get Early Access" email capture form.

## Stack

- **Next.js 14** (App Router, Server Components by default)
- **TypeScript** (strict mode)
- **Tailwind CSS** — design tokens (colors, fonts) defined in `tailwind.config.ts`
- **Node.js API route + Postgres (Neon)** — `app/api/early-access/route.ts` validates and persists
  email signups using `@neondatabase/serverless` (`lib/db.ts`), the driver built for exactly this:
  serverless functions on Vercel

## Design direction

The redesign leans into the actual subject matter — physical media becoming a permanent digital
collection — rather than a generic streaming-service look:

- **Signature element**: an animated filmstrip (`components/ReelSignature.tsx`) that cycles
  DVD → photo → document → play, with a running mono timecode, to visualize "your media, digitized."
- **Palette**: matches the real X-Streamify brand — black background, the brand red from the
  logo/CTA buttons (`#DC2626`), and the brand green from the logo's "X" (`#77E238`) used sparingly
  as a highlight. Tokens live in `tailwind.config.ts` under `ink` (backgrounds), `paper` (text),
  and `brand.red` / `brand.green` (accents).
- **Type**: Fraunces (display, used sparingly for headlines) + IBM Plex Sans (body) + IBM Plex
  Mono (timecodes, labels, FAQ indices) — a pairing that nods to film/archive tooling.
- **Logo & favicon**: `public/logo.png` is the real lockup (used in the nav and footer via
  `next/image`); `app/icon.png` and `app/apple-icon.png` are auto-detected by Next.js as the
  favicon and Apple touch icon (cropped from the logo's icon mark). `public/favicon.ico` is also
  included for older browsers/bookmarks that expect it at that exact path.

## Getting started

1. Get a Postgres connection string. The fastest path is a free [Neon](https://neon.tech)
   database — create a project, copy the connection string from the dashboard.
2. Copy `.env.local.example` to `.env.local` and paste your connection string into
   `DATABASE_URL`.
3. Install and run:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The `early_access_signups` table is created
automatically on first request — no separate migration step.

> Note: `next/font/google` fetches font files from Google Fonts at build time, which requires
> outbound access to `fonts.googleapis.com` / `fonts.gstatic.com`. This works out of the box on
> Vercel and any normal dev machine with internet access.

## Deploying to Vercel

1. Push this project to a GitHub repo and [import it on Vercel](https://vercel.com/new).
2. In the new project, go to **Storage → Create Database → Postgres** (this provisions a Neon
   database and connects it to the project automatically — no manual env vars needed).
3. Deploy. Vercel injects `DATABASE_URL` into the deployment for you.
4. To develop locally against that same database, run `vercel env pull .env.local` after linking
   the project with `vercel link` — this writes the real connection string into `.env.local`.

The API route (`app/api/early-access/route.ts`) is a standard Node.js serverless function under
the hood — no extra Vercel config needed beyond the database connection above.

## Project structure

```
app/
  layout.tsx          Root layout, font loading, metadata
  page.tsx             Composes all sections
  globals.css          Tailwind layers + reduced-motion handling
  api/early-access/
    route.ts           POST: validate + persist an email signup to Postgres
                        GET:  returns current signup count (debug-only, remove before shipping)
components/
  Nav.tsx
  Hero.tsx
  ReelSignature.tsx     Signature animated filmstrip (client component)
  EarlyAccessForm.tsx   Email capture form wired to the API route (client component)
  WhyXStreamify.tsx
  HowItWorks.tsx
  FAQ.tsx               Accordion (client component)
  CTABand.tsx
  Footer.tsx
```

## Data storage

Signups persist in Postgres, using the `@neondatabase/serverless` driver — the recommended way to
talk to Postgres from Vercel serverless functions (a plain `pg` connection pool doesn't survive
serverless cold starts well; Neon's driver talks HTTP under the hood instead). The schema lives in
`lib/db.ts` and is created automatically on first use:

```sql
CREATE TABLE early_access_signups (
  email TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

`addSignup` and `countSignups` in `lib/db.ts` are the only two functions `route.ts` calls, so if
you ever want to swap the underlying provider (a self-hosted Postgres, Supabase, PlanetScale,
etc.), that's the entire surface area to change.

## Next steps worth discussing

- Hook the "Learn more →" links (Add Media / Stream Anywhere / Store Securely) up to real
  sub-pages or modals instead of dead links.
- Replace the placeholder legal pages (`/privacy`, `/terms`, `/do-not-sell`) with real routes.
- Add an analytics event on early-access submission to measure funnel conversion.
# xstreamify
