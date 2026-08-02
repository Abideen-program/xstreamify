# X-Streamify

The X-Streamify marketing site **and** the actual product — a private vault where you upload
video, photos, and documents once and stream them back from anywhere. Built as a Next.js 14
(App Router) app in TypeScript, styled with Tailwind CSS.

## Stack

- **Next.js 14** (App Router, Server Components by default)
- **TypeScript** (strict mode)
- **Tailwind CSS** — design tokens (colors, fonts) defined in `tailwind.config.ts`
- **Postgres (Neon)** — `lib/db.ts`, via `@neondatabase/serverless`, for early-access signups and
  vault media metadata
- **Auth (Clerk)** — `middleware.ts` protects `/vault` and `/api/media/*`; sign-in/sign-up pages
  use Clerk's prebuilt UI
- **File storage (Cloudflare R2)** — `lib/r2.ts`, S3-compatible, zero egress fees. Files upload
  directly from the browser to R2 via presigned URLs — they never pass through the Next.js server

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

You need three things before this runs locally: a Postgres database, a Clerk app, and an R2 bucket.
All three have free tiers big enough for development.

**1. Postgres** — create a free [Neon](https://neon.tech) project, copy the connection string.

**2. Clerk (auth)** — create a free app at [clerk.com](https://clerk.com), then from
**API Keys** copy the publishable key and secret key.

**3. Cloudflare R2 (file storage)**:
   - In the [Cloudflare dashboard](https://dash.cloudflare.com), go to **R2 Object Storage** →
     create a bucket (e.g. `xstreamify-vault`). Keep it **private** — the app generates short-lived
     signed URLs for every upload/download, so the bucket itself never needs to be public.
   - Go to **R2 → Manage R2 API Tokens** → create a token with **Object Read & Write** permission,
     scoped to that bucket. This gives you the access key ID and secret access key.
   - Your account ID is in the URL of your R2 dashboard, or on the right sidebar of the Cloudflare
     dashboard home.

**4. Put it all together:**

```bash
cp .env.local.example .env.local
# fill in DATABASE_URL, the two CLERK_ keys, and the four R2_ values
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Sign up for an account, then visit `/vault`
to upload and stream something back. Both the `early_access_signups` and `media` tables are
created automatically on first use — no separate migration step.

> Note: `next/font/google` fetches font files from Google Fonts at build time, which requires
> outbound access to `fonts.googleapis.com` / `fonts.gstatic.com`. This works out of the box on
> Vercel and any normal dev machine with internet access.

## Deploying to Vercel

1. Push this project to a GitHub repo and [import it on Vercel](https://vercel.com/new).
2. In the new project, go to **Storage → Create Database → Postgres** (provisions Neon and
   connects it automatically — no manual env var for `DATABASE_URL`).
3. In **Settings → Environment Variables**, add the Clerk and R2 values from your `.env.local`
   (these two services aren't Vercel-native integrations, so they don't get injected automatically
   the way the database does).
4. Deploy.
5. To develop locally against the same Postgres database, run `vercel env pull .env.local` after
   linking the project with `vercel link` — note this only pulls `DATABASE_URL`; your Clerk/R2
   values in `.env.local` stay as you set them.

The API routes are standard Node.js serverless functions under the hood — no extra Vercel config
needed beyond the environment variables above.

## Project structure

```
middleware.ts           Clerk auth — protects /vault and /api/media/* routes
app/
  layout.tsx            Root layout, ClerkProvider, font loading, metadata
  page.tsx               Composes the marketing page sections
  globals.css            Tailwind layers + reduced-motion handling
  vault/
    page.tsx              The protected vault dashboard
  sign-in/[[...sign-in]]/page.tsx   Clerk hosted sign-in
  sign-up/[[...sign-up]]/page.tsx   Clerk hosted sign-up
  api/
    early-access/route.ts           POST/GET for the marketing waitlist form
    media/
      route.ts                       POST: finalize a completed upload · GET: list your library
      presign/route.ts               POST: issue a presigned R2 upload URL
      [id]/route.ts                  GET: signed playback/download URL · DELETE: remove a file
lib/
  db.ts                  Postgres access — early-access signups + vault media metadata
  r2.ts                  R2 (S3-compatible) presigned upload/download URL generation
components/
  Nav.tsx, Hero.tsx, ReelSignature.tsx, EarlyAccessForm.tsx, WhyXStreamify.tsx,
  HowItWorks.tsx, FAQ.tsx, CTABand.tsx, Footer.tsx     Marketing page sections
  vault/
    VaultHeader.tsx        Vault section header with Clerk's UserButton
    VaultApp.tsx            Main dashboard: filter tabs + library grid, holds shared state
    UploadDropzone.tsx      Drag-and-drop upload, direct-to-R2, per-file progress
    MediaCard.tsx           Lazy-loads a signed URL on demand; plays/views/downloads a file
    types.ts                Shared MediaItem/MediaKind types for the client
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

## The vault: how uploads and playback actually work

**Upload path** (`UploadDropzone.tsx` → `/api/media/presign` → browser → R2 → `/api/media`):
1. The browser asks `/api/media/presign` for a presigned R2 upload URL. This route runs a quick
   permission check (are you signed in?) and hands back a URL good for 10 minutes.
2. The browser uploads the file **directly to R2** from that URL — it never touches the Next.js
   server. This matters: Vercel serverless functions have request size and duration limits that
   make routing large video files through them impractical.
3. Once the upload succeeds, the browser calls `/api/media` to record the file's metadata
   (title, type, size, R2 key) in Postgres, scoped to your Clerk user ID.

**Playback path** (`MediaCard.tsx` → `/api/media/[id]` → R2):
The R2 bucket is private — there's no public URL for any file. Every time you play a video, view
a photo, or download a document, the client asks `/api/media/[id]` for a fresh signed URL (valid
1 hour), and the server only issues one after confirming the file belongs to you. This is what
backs the "private by default" promise on the marketing page — nothing is reachable without going
through that ownership check first.

**Current, deliberate limits worth knowing about:**
- **No adaptive bitrate streaming yet.** Videos play back as plain files via the browser's native
  `<video>` tag (which does support seeking via HTTP range requests — it just doesn't downgrade
  quality on a slow connection). Adding that means introducing Cloudflare Stream or Mux, which
  costs money from the first video — worth doing once there's a real reason to, not before.
- **Single-part uploads, capped at 4.5GB.** Fine for most video files; a very long or high-bitrate
  recording could exceed it. Multipart upload (splitting a big file into chunks) fixes this and is
  a reasonable next step once you're testing with real DVD-length rips.
- **10GB total on R2's free tier.** Enough to build and test the whole loop with a handful of
  files. Real usage — especially anything DVD-sized — will need a paid R2 plan (still no egress
  fees, just $0.015/GB-month for storage beyond the free 10GB).

## Next steps worth discussing

- **Billing** — nothing charges real money yet. Stripe integration is the natural next feature
  once the upload/playback loop feels solid.
- **Family sharing** — every file is currently private to exactly one Clerk user; there's no
  concept yet of inviting someone else to view your library.
- **Multipart upload** for files over 4.5GB.
- **DVD-to-digital intake** — still entirely unbuilt; this is a physical/operational process
  before it's a software one (see the earlier conversation on this).
- Hook the "Learn more →" links on the marketing page (Add Media / Stream Anywhere / Store
  Securely) up to real sub-pages or modals instead of dead links.
- Replace the placeholder legal pages (`/privacy`, `/terms`, `/do-not-sell`) with real routes.
