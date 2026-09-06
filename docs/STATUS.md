# BAFC website rebuild — status and roadmap

Date: 2026-09-06. Repo: https://github.com/pochtmanr/bafccoil. Live WordPress site being replaced: https://bafc.co.il.

This document records what the first session delivered, what was verified, what was left out, and a prioritised roadmap for the next sessions. Each roadmap item is written so it can be handed to a new session as-is.

---

## 1. What was done

### Migration
- Scraped every real page of the live site (25 pages) with `scripts/scrape.mjs`. Text digests, raw main-content HTML and page titles are in `reference/pages/`; 268 images and the intro video were downloaded into `public/images` and `public/video`. Photos were downscaled to a 2200px maximum edge (61MB → 16MB).
- Transcribed all Hebrew copy verbatim into typed content files under `content/`: `home.ts`, `services.ts` (12 services with body, highlights and feature grids), `team.ts` (4 members), `testimonials.ts` (4), `pages/about.ts`, `contact.ts`, `careers.ts`, `press.ts` (7 press items), `privacy.ts` (97 blocks), `accessibility.ts` (78 blocks), plus `site.ts` (identity, phones, socials, third-party IDs) and `nav.ts`.
- Agreed content fixes applied: footer "Follow Us" dead links and Dribbble icon replaced with the real 4 socials; empty "Our Newsletter" block removed; `office@bafc.com` → `office@bafc.co.il`; zero-width characters stripped; a list duplicated on the court-opinions service page kept once.

### Site
- Next.js 16.3 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, Motion, Embla, lucide-react, Resend, zod. `pnpm`.
- Pages: home (14 sections in the original order), about, services overview, 12 service pages, team + 4 member pages, contact, careers, press, privacy statement, accessibility statement, 404. 30 static pages in the build.
- Global chrome: top bar, sticky header with dropdown and mobile drawer, footer, inner-page title band with breadcrumbs, WhatsApp button (bottom-left), Continually chat and Enable accessibility widget (lazy-loaded), Google tag (`GT-M3K37F2`, `AW-742971268`).
- Homepage services grid and contact form, both broken (empty) on the live WordPress site, now work: 6 featured services with a link to all 12; a form with name, phone, email, message.
- Contact form: server action (`app/actions/contact.ts`) with zod validation, honeypot, Hebrew error messages, Resend email to `CONTACT_TO`.
- Design: original palette (`#1e73be` primary), Open Sans with Hebrew subset, RTL throughout with logical CSS properties, one orchestrated hero reveal, restrained scroll reveals, animated counters, YouTube click-to-load facade, self-hosted video, `prefers-reduced-motion` respected, visible focus rings, skip link.
- URLs: public paths are identical to the old site, Hebrew included (`/אודות`, `/שירותים/מיסוי-קריפטו`). Next.js cannot resolve Hebrew route folders (404 in dev, build crash), so routes are ASCII (`/about`, `/services/[slug]`…) and `proxy.ts` rewrites Hebrew → ASCII; direct ASCII hits 308-redirect to the Hebrew canonical. Mapping lives in `content/slugs.ts`. Old demo pages (`/blog-1`, `/pricing-table`, `/single-service-2`, `/מאמרים`, `/שירותים`, `/המלצה/*`) redirect permanently to real pages.
- SEO: per-page `metadata` (titles keep the original "X - בויארין אמסלם ושות רו"ח" pattern), canonical URLs, Open Graph, `sitemap.xml` (25 URLs), `robots.txt`, JSON-LD (`AccountingService` with address, hours, socials; `BreadcrumbList`; `Person`; `Service`), Google site verification meta. `llms.txt` for AI agents (generated from content).
- Docs: `README.md` (structure, run, deploy), `.env.example`.

### Verified
- `pnpm build`: 30/30 pages prerendered. `pnpm lint` and `tsc --noEmit`: clean.
- Every public route returns 200; trailing-slash, ASCII and legacy paths redirect; sitemap lists all canonical URLs; canonical/title tags correct.
- Screenshots reviewed at 1440px and 390px for home, services, a service page, a member page, about, contact. A mobile horizontal-overflow bug (drawer panel) was found and fixed.
- Lighthouse 12, mobile emulation, production build on localhost (numbers will differ on Vercel with a CDN):

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Home | 91 | 72 before our fixes, 78 after; the remaining deductions are all the Enable widget (see §3) | 100 | 100 | 3.5 s | 0 | 70 ms |
| Service (crypto tax) | 99 | 79 (same Enable deductions) | 100 | 100 | 2.3 s | 0 | 30 ms |

---

## 2. Left out or changed on purpose
- Header search box: not rebuilt. There is no search backend; a box that leads nowhere is worse than none.
- Three images are 404 on the live site itself (video thumbnail, careers image, a contact-page decoration). The video poster now uses another office photo; the other two are dropped.
- Homepage shows 6 featured services (user decision), the services page shows all 12.
- Original typos and quirks in the Hebrew are preserved on purpose (e.g. "לצועד", "תוכלי", "מיחדות", missing spaces in two service excerpts). The client should review and approve edits; then they are one-line changes in `content/`.
- Hebrew vs English URLs: kept Hebrew so Google rankings and inbound links carry over without redirects. Switching to English later is a small change (flip `proxy.ts` to redirect Hebrew → English) but should not be done at launch.

---

## 3. Known gaps and open issues

| Area | Issue | Owner / fix |
|---|---|---|
| Contact form | Not sending yet: needs `RESEND_API_KEY`; `CONTACT_FROM` must be on a domain verified in Resend (SPF + DKIM for `bafc.co.il`). Until then the form shows the Hebrew error message. | Client creates Resend account, we add DNS records. |
| Continually chat | The bubble opens but the bot does not answer. This is the client's Continually account (app `wxky48v9qypg`, bot `ne9y6pm72yzk`), not the site: the conversation flow is configured in their dashboard and the plan may have lapsed. Also loads an external script on every page and drags accessibility/performance. | Decide: fix in Continually, or replace (see roadmap B). |
| Enable accessibility widget | Works (toolbar renders) but its own markup fails 5 Lighthouse audits: `aria-labeledby` typo, `menuitem` without a menu parent, unnamed dialog, unnamed language buttons. We cannot fix third-party markup. License key is in `content/site.ts`; confirm it is active and paid. | Raise with Enable, or replace with a compliant widget / native controls. |
| Accessibility (ours) | Fixed in this session after the audit: muted text contrast (now 5.7:1), translucent white text on blue panels, star-rating `aria-label` on a div, carousel dot target size. Remaining Lighthouse deductions are all from the Enable widget. | Re-run Lighthouse after deploy. |
| Performance | Home LCP 3.5 s on throttled mobile: the hero photo (2560px source). Service pages are at 99. | Roadmap D. |
| Analytics | Only the legacy Google tag (`GT-M3K37F2`) and Google Ads (`AW-742971268`) from the old site are wired. No GA4 property confirmed, no events, no Vercel Analytics. | Roadmap C. |
| Accessibility statement | The text is copied verbatim from the old site and refers to the old implementation. Israeli law (IS 5568 / WCAG 2.0 AA, Equal Rights for Persons with Disabilities regulations) requires an up-to-date statement with the coordinator's contact and date. | Client + us: update `content/pages/accessibility.ts`. |
| Privacy statement | Verbatim from the old site. Israel's Privacy Protection Law Amendment 13 (in force Aug 2025) tightened notice requirements; analytics/marketing cookies also need a consent mechanism. | Legal review by client; consent banner in roadmap C. |
| Git | Repo pushed to GitHub `main`. No CI yet. | Roadmap F. |

---

## 4. Roadmap for the next sessions (prioritised)

### A. Launch blockers
1. **Resend**: create account, add `bafc.co.il` domain, add SPF/DKIM/DMARC DNS records, set `RESEND_API_KEY`, `CONTACT_TO=office@bafc.co.il`, `CONTACT_FROM="BAFC <no-reply@bafc.co.il>"` in Vercel. Send a test from the live form and confirm delivery and reply-to.
2. **Vercel**: import the GitHub repo, set env vars, get the preview URL, run Lighthouse on it.
3. **Cutover plan**: keep WordPress running until DNS switches; export a full WP backup (All-in-One WP Migration or hosting backup) first; lower DNS TTL a day before; point `bafc.co.il` and `www` to Vercel; confirm HTTPS; keep the old host for 30 days as fallback.
4. **Google Search Console**: verify the property (meta tag already in place), submit `sitemap.xml`, watch Coverage and 404 reports for two weeks after cutover; add any missed old URL to the redirect maps in `next.config.ts` / `proxy.ts`.
5. **Accessibility statement** and **privacy statement** updates from the client (see §3).
6. Client content review: typos list, phone/email formatting, hours, the 6 featured services, hero video.

### B. Contact forms and chat (conversion)
1. **Form everywhere it is needed**: service pages currently link "בקש התקשרות חזרה" to the homepage form; add a compact form in the service sidebar and on the team pages. Add a thank-you state with a conversion event (Google Ads + GA4). Optional: a `/תודה` page for ads tracking.
2. **Spam and abuse**: honeypot exists; add Cloudflare Turnstile (free, invisible) and per-IP rate limiting (Upstash Redis or Vercel WAF rate-limit rule).
3. **Lead storage and CRM**: emails alone get lost. Options: Zoho CRM (the user already has a Zoho CRM connector), a Google Sheet via webhook, or a small Postgres table (Neon/Supabase) with an admin list. Recommendation: push each lead to Zoho CRM as a Lead and email as backup. Auto-reply to the lead in Hebrew ("קיבלנו את פנייתך…").
4. **Chat**: three options, in order of recommendation.
   - Replace Continually with an **AI assistant** built into the site: an API route using the Claude API with the firm's services/FAQ as context, Hebrew, answers questions, captures name+phone, hands off to WhatsApp or the form, logs conversations. Fully under our control, no third-party script, better performance and accessibility.
   - Replace with a **WhatsApp-first** widget: a small bubble that opens a pre-filled WhatsApp message (the firm already answers WhatsApp). Zero maintenance.
   - Keep Continually and fix the bot flow in their dashboard (needs the client's login; check plan status).
5. Click-to-call and WhatsApp buttons already exist; add tracked events (see C).

### C. Analytics and consent
1. **GA4**: confirm or create a GA4 property (`G-XXXXXXX`); add via `@next/third-parties` `GoogleAnalytics`; keep the Ads tag. Define events: `generate_lead` (form success), `whatsapp_click`, `phone_click`, `email_click`, `video_play`, `service_view`. Mark `generate_lead` as a conversion and import it into Google Ads.
2. **Vercel Analytics + Speed Insights**: `pnpm add @vercel/analytics @vercel/speed-insights`, add both components to `app/layout.tsx`. Gives real-user Core Web Vitals per page.
3. **Consent**: add a Hebrew cookie banner with Google Consent Mode v2 (analytics/ads denied until accepted). Required for the privacy-law position above and for Google Ads in the EEA if any traffic comes from there.
4. Optional: Microsoft Clarity (free heatmaps/recordings), Google Business Profile link and UTM conventions for campaigns.

### D. SEO to the maximum
Already at Lighthouse SEO 100; the remaining work is content and off-page.
1. **Metadata review**: many descriptions are the first 155 characters of the page text. Write a hand-crafted Hebrew title + description per page with target keywords (e.g. "מיסוי קריפטו", "רואה חשבון בני ברק", "שירותי CFO", "החזר מס שבח"). Fields are in `content/*` `seo` objects.
2. **Open Graph images**: add a 1200×630 branded image (static, or a dynamic `opengraph-image.tsx` per service with a bundled Hebrew font) and Twitter card metadata.
3. **Structured data**: add `FAQPage` to service pages (write 3–5 real Q&As each), `LocalBusiness` `geo` coordinates and `priceRange`, `VideoObject` for the two videos. Do not add `AggregateRating` unless reviews are collected on the site itself (Google policy).
4. **Image alt text audit**: several alts are filenames or generic ("M_Y06535", "צוות המשרד"). Write descriptive Hebrew alts in `content/`.
5. **Content for long-tail**: a `/מאמרים` articles section (MDX in the repo, same content-as-code approach, sitemap + `Article` schema + author = team member). Topics from the press page and services: crypto tax reporting, מס שבח refunds, payroll auditor law, digital bookkeeping for freelancers. This is the biggest ranking lever.
6. **Internal linking**: link related services to each other and from articles; add a "services" mega-menu like the original theme intended.
7. **Performance for Core Web Vitals**: serve a smaller hero crop (1600px), keep `priority`, consider a lighter first-paint image for mobile via `<picture>`/`sizes`; audit third-party scripts (Continually + Enable are the heaviest; load on first interaction or replace per B4).
8. **Old asset URLs**: images from `wp-content/uploads/...` are indexed in Google Images; optional redirect map to the new `/images/...` paths.
9. **Local SEO**: Google Business Profile with the same NAP (name, address, phone) as the site, link it in JSON-LD `sameAs`.
10. **Monitoring**: Search Console alerts, monthly Lighthouse/PSI checks, sitemap `lastmod` from real edit dates (currently build time).

### E. Accessibility (IS 5568 / WCAG 2.0 AA)
1. Manual pass with VoiceOver (macOS/iOS) and keyboard only: header dropdown, mobile drawer, video modal, carousel, form errors.
2. Decide on the Enable widget (see §3). If kept, confirm the license and ask Enable about the invalid ARIA; if replaced, a compliant alternative or native font-size/contrast controls.
3. Update the accessibility statement (coordinator name, phone, email, date, list of adjustments made).
4. Add automated checks: `@axe-core/playwright` in CI on 5 representative pages.

### F. Engineering hygiene
1. **CI**: GitHub Actions running `pnpm lint`, `tsc --noEmit`, `pnpm build`, and Playwright smoke tests (all routes 200, redirects, form validation) on every PR. Vercel preview deploys per PR.
2. **Security headers** in `next.config.ts`: HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and a CSP once the third-party script list is final.
3. **Error monitoring**: Sentry (or Vercel's built-in logs) for the server action and proxy. Uptime check on the production URL.
4. Dependabot/Renovate for dependency updates; pin Node version in `package.json` `engines`.
5. Tests for `content/slugs.ts` mapping (every service and member has a key; every public path round-trips).

### G. AI agents
1. `llms.txt` is live at `/llms.txt` (generated from content). Add `/llms-full.txt` with the full page texts once the articles section exists.
2. `robots.txt`: explicitly allow `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended` (currently allowed by the wildcard; make it explicit so a future tightening does not block them by accident).
3. Keep JSON-LD complete; it is what agents and search engines read first.

---

## 5. How to work on this repo
- `pnpm dev` → http://localhost:3000. `pnpm build && pnpm start` for production behaviour (the proxy and redirects behave the same in both).
- All copy lives in `content/`. Do not hard-code text in components.
- New page: create an ASCII route folder under `app/`, add its Hebrew public path to `content/slugs.ts`, add the link to `content/nav.ts`, add it to `app/sitemap.ts`.
- Run `pnpm lint` and `pnpm build` before pushing. Lighthouse: `pnpm dlx lighthouse@12 <url> --form-factor=mobile --screenEmulation.mobile`.
- Commit convention: short imperative subject, body explaining why.
