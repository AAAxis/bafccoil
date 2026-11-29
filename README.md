# BAFC — bafc.co.il

Next.js rebuild of the Boiarin & Amsalem accounting firm website (Hebrew, RTL).
Replaces the WordPress/Elementor site 1:1 in content and structure, with a modern
stack: Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4, Motion,
Embla, Resend.

## Run

```bash
pnpm install
cp .env.example .env.local   # fill RESEND_API_KEY for the contact form
pnpm dev                     # http://localhost:3000
pnpm build && pnpm start     # production
pnpm lint
```

## How it is organised

- `content/` — all copy, verbatim Hebrew from the original site. Components never
  hard-code text. `site.ts` (identity, phones, socials, widget IDs), `nav.ts`
  (menus + public routes), `home.ts`, `services.ts` (12 services), `team.ts`,
  `testimonials.ts`, `pages/*` (about, contact, careers, press, privacy,
  accessibility), `slugs.ts` (Hebrew URL ↔ ASCII route map).
- `app/` — routes. Folders are ASCII (`about`, `services/[slug]`, `team/[slug]`…)
  because Next.js does not resolve non-ASCII folder names. `proxy.ts` rewrites the
  public Hebrew URLs (identical to the old site, e.g. `/אודות`,
  `/שירותים/מיסוי-קריפטו`) to those routes and 308-redirects direct hits on the
  ASCII paths back to the canonical Hebrew URL. Add a page: create the ASCII route,
  add its Hebrew path to `content/slugs.ts`, link to it via `routes` in `nav.ts`.
- `components/layout` (top bar, sticky header + mobile drawer, footer, inner-page
  hero, floating widgets), `components/home` (one file per homepage section),
  `components/ui` (Button, SectionHeading, Reveal, Counter, VideoModal, RichText…),
  `components/seo` (JSON-LD).
- `app/actions/contact.ts` — server action: zod validation, honeypot, Resend email
  to `CONTACT_TO` (default office@bafc.co.il).
- `public/images`, `public/video` — assets downloaded from the live site by
  `scripts/scrape.mjs` (one-off; large photos downscaled to 2200px).
- `reference/` — the original HTML dump, screenshots and per-page text digests used
  for the migration. Not deployed.

## SEO

Per-page `metadata` (titles keep the original "X - בויארין אמסלם ושות רו"ח"
pattern), canonical Hebrew URLs, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD
(`AccountingService`, `BreadcrumbList`, `Person`, `Service`). Old demo-page URLs
from the WordPress theme are permanently redirected (see `next.config.ts` and
`proxy.ts`).

## Third-party

Google tag (`GT-M3K37F2`, `AW-742971268`), Continually chat, Enable accessibility
widget, WhatsApp button. IDs live in `content/site.ts`.

## Deploy

Live on the BAFC Azure VM (51.4.105.75), not Vercel. Host nginx terminates TLS for
`bafc.co.il` / `www.bafc.co.il` (Let's Encrypt via certbot, auto-renewed) and proxies
`/` to the Next.js container on `127.0.0.1:3022`. `/accounter/` and `/audit` on the
same domain are separate apps routed by that nginx config.

Build and run with the `Dockerfile` (Node 22, `pnpm build`, `pnpm start` on port 3000).
Set `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` as container env. Verify the
`bafc.co.il` domain in Resend so `CONTACT_FROM` can use it.

`deploy/2026-11-26-accounter/` holds the one-off scripts and nginx snippet used for the
26 Nov 2026 Accounter cutover. They are a record, already applied; do not re-run them.
