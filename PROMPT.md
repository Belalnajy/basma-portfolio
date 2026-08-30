# Build prompt — Basma El-Wazzan portfolio

> Copy everything below this line into a fresh Claude Code session inside this repo.
> Raw assets are already organized under `content/raw/` (see `content/raw/NOTES.md`).

---

Build a premium, bilingual (Arabic + English, full RTL) portfolio website for **Basma El-Wazzan**, a UI/UX Designer based in Egypt who designs intuitive, modern interfaces for web and mobile products — with a strong track record of Arabic/RTL and bilingual product design across the MENA market (Egypt, KSA, Kuwait, Africa).

The portfolio's job is to get her hired / contracted. Every decision serves three goals: **(1) a recruiter understands who she is in 5 seconds, (2) sees proof of craft in 30 seconds, (3) can read a real case study in 3 minutes.** Motion and polish must amplify the work, never compete with it.

## 0. Ground rules

- Work in this repo (`/home/belal/Documents/basma-portfolio`). The git repo exists but is empty — scaffold from scratch.
- Read `content/raw/NOTES.md` first. All screenshots are in `content/raw/<project-slug>/`, certificates in `content/raw/docs/`.
- Any data not provided below is marked `[TODO]`. **Do not invent facts** (years, clients' claims, metrics, bio details). Use clearly-labeled placeholder copy for `[TODO]` items and keep a `TODO.md` at the repo root listing everything the designer must supply. Build fully regardless — the site must be complete and deployable with placeholders.
- Commit after each milestone (see §9) with clear messages.

## 1. Tech stack (non-negotiable)

| Layer | Choice |
|---|---|
| Framework | **Next.js 15** (App Router, React Server Components) + **TypeScript** (strict) |
| Styling | **Tailwind CSS v4** — use **logical properties only** (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`) so RTL works without overrides |
| i18n | **next-intl** with `[locale]` segment routing (`/en/...`, `/ar/...`), locale-aware `<html lang dir>`, `hreflang` alternates, cookie + `Accept-Language` detection, middleware redirect from `/` |
| Scroll | **Lenis** (smooth scroll) wired into GSAP ticker |
| Animation | **GSAP + ScrollTrigger** for scroll-driven reveals/pins/parallax; **Framer Motion** (`motion`) for page transitions, `layoutId` shared-element transitions, hover/tap micro-interactions; **SplitType** for line/word/char text reveals |
| Theme | **next-themes** — dark by default, light toggle, no flash (script in `<head>`) |
| Fonts | **next/font/google**: `Alexandria` (headings — geometric, supports Arabic + Latin) and `IBM Plex Sans Arabic` (body — supports Arabic + Latin). Subset per locale, `display: swap`. One font stack per role that works in both scripts — do not swap fonts per locale. |
| Images | `next/image` + `sharp`, blur placeholders generated at build (`plaiceholder` or a build script), AVIF/WebP |
| Content | Typed TS content files in `src/content/` validated with **zod** at build time. Bilingual strings as `{ en: string; ar: string }`. No CMS. |
| Contact | **Resend** via a server action + `react-hook-form` + zod; honeypot + rate limit; fall back to `mailto:` if `RESEND_API_KEY` is absent |
| SEO | `generateMetadata` per page/locale, OpenGraph images via `next/og` (one per project, rendered from project data), `sitemap.ts`, `robots.ts`, JSON-LD `Person` on About |
| Quality | ESLint (next/core-web-vitals + jsx-a11y), Prettier, `tsc --noEmit` in CI script, Playwright smoke test that visits every route in both locales |
| Analytics | `@vercel/analytics` + `@vercel/speed-insights` |
| Deploy | Vercel (add `vercel.json` only if needed) |

## 2. Information architecture

```
/[locale]
  /                      Home
  /work                  All projects (filter: All / Web / Mobile / Web + Mobile)
  /work/[slug]           Case study (tier 1) or showcase (tier 2)
  /about                 Bio, process, certifications, tools
  /contact               Form + direct links
```

Navigation: logo (wordmark "Basma" — make an SVG wordmark), Work, About, Contact, language switch (AR ⇄ EN — preserves current route), theme toggle. Sticky, blurs on scroll, hides on scroll-down / shows on scroll-up. Mobile: full-screen overlay menu with staggered link reveal.

## 3. Projects — the content

Ten projects, two tiers. **Tier 1 = full case study page. Tier 2 = showcase page** (same template with the process section collapsed to a short "Highlights" list).

### Project schema (`src/content/projects/<slug>.ts`)

```ts
type Project = {
  slug: string
  title: { en: string; ar: string }
  tagline: { en: string; ar: string }        // one line under the title
  client: { en: string; ar: string }
  industry: { en: string; ar: string }
  platform: 'web' | 'mobile' | 'web-mobile'
  market: string                              // e.g. "KSA", "Egypt"
  languages: ('ar' | 'en')[]                  // languages the PRODUCT was designed in
  year: number | null                         // [TODO] — render "2025" placeholder if null
  role: { en: string; ar: string }            // [TODO] default "UI/UX Designer"
  tools: string[]                             // [TODO] default ["Figma"]
  liveUrl?: string                            // [TODO]
  tier: 1 | 2
  featured: boolean                           // shows on Home
  order: number
  palette: { bg: string; accent: string; fg: string }   // drives the case-study hero + card hover
  cover: string                               // path under /public/projects/<slug>/
  screens: { src: string; alt: {en;ar}; kind: 'web' | 'mobile'; caption?: {en;ar} }[]
  overview:  { en: string; ar: string }
  challenge: { en: string; ar: string }       // [TODO] if unknown — write a neutral, non-fabricated framing
  process:   { title: {en;ar}; body: {en;ar} }[]
  solution:  { en: string; ar: string }
  highlights: { en: string; ar: string }[]    // 3–5 bullets, derived from what the screens actually show
  outcome?:  { en: string; ar: string }       // [TODO] only if the designer provides real results
}
```

### The ten projects

| # | Slug | Title | Platform | Market / lang | Tier | Featured | Palette (from screens) | Raw folder(s) |
|---|---|---|---|---|---|---|---|---|
| 1 | `indstrz` | Indstrz — Industrial B2B Platform | web-mobile | Egypt · EN | **1** | ✅ | #0A0A0A / #F5A623 / #FFFFFF | `indstrz-web`, `indstrz-mobile` |
| 2 | `bilqalam` | Bilqalam Institute — Quran & Arabic Learning | web | — · AR+EN | **1** | ✅ | #0F3D3E / #C9A24D / #FBF7EE | `bilqalam-institute` |
| 3 | `medicta` | Medicta — Medical Offers & Booking | mobile | KSA · EN | **1** | ✅ | #FFFFFF / #0D9488 / #111827 | `medicta-mobile` |
| 4 | `sf-shopping` | S&F — Smart & Fast Shopping | web | KSA · AR | **1** | ✅ | #FFFFFF / #4CAF50 / #2E4A5A | `sf-smart-fast-shopping` |
| 5 | `ns-motors` | NS Motors — Luxury Car Marketplace | web | KSA · AR | 2 | — | #0B1220 / #7CC4FF / #E53935 | `ns-motors` |
| 6 | `waferlee` | Waferlee — Deals & Coupons Community | web | — · EN | 2 | — | #2B2B2B / #6FC1B0 / #FFFFFF | `waferlee` |
| 7 | `journal-rs` | Journal of Research & Studies | web | — · AR | 2 | — | #FFFFFF / #1E3A8A / #C9A24D | `journal-research-studies` |
| 8 | `uduipa` | UDUIPA — African Private Universities Union | web | Africa · AR | 2 | — | #111111 / #D4AF37 / #FFFFFF | `uduipa-african-universities-union` |
| 9 | `kmbc` | KMBC Co. — Construction | web | Kuwait · EN | 2 | — | #0B1A2E / #FF8A65 / #FFFFFF | `kmbc-construction` |
| 10 | `journal-rs` auth flows are part of #7; no separate entry | | | | | | | |

(9 distinct projects; Indstrz counts as one cross-platform case study. Verify the palettes against the screenshots and adjust.)

**Per-project content guidance** — write from what is visible in the screens; do not invent research or metrics:

- **Indstrz** (hero case study): B2B marketplace connecting Egyptian manufacturers to global markets. Web: home, vendors directory (126+ vendors), blog. Mobile: home, categories, product detail, RFQ (request-for-quotation) form, blog. Angle: *one design system across web + mobile* — show the shared components (orange CTA, category icon chips, product cards) side by side. Process: information architecture for a multi-role marketplace (buyers, vendors, factories), RFQ form design (field grouping, required-field hierarchy, AI-assistant affordance), dark-mode design system.
- **Bilqalam**: Quran & Arabic learning institute. Home, courses catalog with track filters, and **mirrored AR/EN login screens**. Angle: *bilingual product design done right* — show the AR and EN login screens side by side with a toggle; call out typographic scale, mirrored layout, and cultural visual language (teal + gold + Islamic-pattern restraint).
- **Medicta**: Medical offers & appointment booking (KSA). Home, offers by specialty, offer detail, doctor profile with slot picker + payment summary. Angle: *booking flow UX* — the slot picker, the "pay online vs. pay at clinic" breakdown, discount clarity.
- **S&F**: Retail-tech company site (Makkah). Home, about, merchants page with feature grid. Angle: *corporate Arabic web with clear hierarchy* — investor CTA, app download CTA, green accent system.
- **NS Motors**: Luxury car marketplace. Home (brand grid, car condition cards), contact, register split-screen. Highlights only.
- **Waferlee**: Deals & coupons community. Home, all-deals grid, login. Highlights only.
- **Journal of Research & Studies**: Academic journal platform. Home, about, researcher registration form. Highlights: form design for a long academic signup.
- **UDUIPA**: Academic union portal. Home, about, contact. Highlights only.
- **KMBC**: Construction company site. Home only. Highlights only.

### Screens: how to present them

- Copy raw screenshots into `public/projects/<slug>/` with clean names. They are Telegram-compressed JPGs — **add a `TODO.md` item: replace with 2× PNG exports from Figma.**
- **Mobile screens** render inside a CSS-only phone frame component (`<DeviceFrame kind="phone">`) — rounded corners, dynamic-island notch, subtle bezel. Never stretch; `object-fit: cover; object-position: top`.
- **Web screens** render inside a browser frame (`<DeviceFrame kind="browser">`). Full-page tall screenshots use a **scroll-on-hover / scroll-on-scroll** reveal: the image translates upward inside a fixed-height frame (GSAP ScrollTrigger scrub on desktop, autoplay loop on touch).
- Every screen gets a real `alt` in both languages.

## 4. Pages — section by section

### Home
1. **Preloader** (first visit per session only): wordmark draws in + counter 0→100, 1.2 s max, then curtain lifts. Skipped when `prefers-reduced-motion`.
2. **Hero**: oversized heading `clamp(2.75rem, 8vw, 8rem)` — EN: "Designing interfaces people *actually* understand." / AR: equivalent, written natively not translated literally. Staggered line reveal (SplitType lines + masked `y` transform). Under it: name, "UI/UX Designer · Web & Mobile · Arabic + English", availability pill ("Open to work" `[TODO confirm]`). Background: subtle animated grain + one slow-moving gradient blob in the accent color, GPU-only.
3. **Selected work**: the 4 featured projects. Desktop: large cards in a 2-col grid alternating heights (editorial rhythm). Each card: cover in device frame, title, platform badge (Web / Mobile / Web + Mobile), industry tag. Hover: cover scales 1.04, card bg tints to `project.palette.accent` at 8% opacity, custom cursor becomes a "View →" pill. Click: shared-element transition (`layoutId` on the cover) into the case study.
4. **Capabilities strip**: horizontal marquee (pauses on hover, reverses direction in RTL): UI Design · UX Research · Design Systems · Prototyping · Arabic/RTL Design · Mobile Apps · Web Platforms · Design Thinking.
5. **About teaser**: portrait `[TODO photo — use a styled initial monogram placeholder]`, two-sentence bio, the two certification badges (IBM · ITI) with logos, "More about me →".
6. **All work grid**: remaining 5 projects as compact cards.
7. **Contact CTA**: huge "Let's work together" link with underline-draw animation, email bassmawazzan@gmail.com, LinkedIn https://www.linkedin.com/in/basmaelwazzan/, Behance https://www.behance.net/bassmaelwazzan.

### Work (`/work`)
- Filter chips: All · Web · Mobile · Web + Mobile (Framer Motion `layout` reflow; URL `?platform=` synced).
- Masonry-ish grid, same cards as Home.

### Case study (`/work/[slug]`)
1. **Hero**: full-bleed band in `project.palette.bg` with the title, tagline, and cover in a device frame that parallaxes slightly. Meta row: Client · Industry · Platform · Market · Role · Year · Tools.
2. **Overview** — 2–3 sentences.
3. **Challenge** — short.
4. **Process** — 3–4 steps, each a numbered block that pins briefly while its body reveals (GSAP pin, desktop only; stacked on mobile).
5. **Solution / Screens** — the gallery. Mix layouts: one full-width browser frame, then 2–3 phone frames in a row, then a side-by-side comparison block where relevant (Bilqalam AR vs EN; Indstrz web vs mobile). Each image reveals with `clip-path: inset(0 0 100% 0)` → `inset(0)` + scale 1.1 → 1.
6. **Highlights** — 3–5 bullets.
7. **Outcome** — only if real data exists; otherwise omit the section entirely (never fake metrics).
8. **Next project** — big footer card with the next project's title + cover, hover scrolls it up (magnetic).

### About (`/about`)
- Portrait + bio `[TODO bio — draft a neutral 3-sentence placeholder from the facts below]`.
- **Facts we have**: UI/UX Designer, Egypt. ITI (Information Technology Institute, Ministry of Communications & IT) — UI/UX Design Track, Mar 02 – Jul 31 2025. IBM — Enterprise Design Thinking Practitioner, Jun 22 2025 (verify: https://www.credly.com/badges/23cf9ef8-dbf4-4048-8b61-dbb6a8548c7b). Designs bilingual AR/EN products for web and mobile.
- **How I work** — 4 steps (Understand → Define → Design → Validate) framed around Design Thinking; each step gets an icon and 1–2 lines.
- **Certifications** — two cards with issuer logo, title, date, "Verify" link (IBM) / "View certificate" (ITI, opens the rotated PNG from `content/raw/docs/iti-uiux-track-certificate.png` — rotate it 90° clockwise during asset processing).
- **Tools** — `[TODO]` default: Figma, FigJam, Adobe XD, Illustrator, Photoshop, Notion, Maze — mark as placeholder.
- **Experience timeline** — `[TODO]` — render the ITI track as the first entry; leave a visibly-placeholder second entry.
- JSON-LD `Person`.

### Contact (`/contact`)
- Left: big heading, email bassmawazzan@gmail.com, socials (Behance https://www.behance.net/bassmaelwazzan, LinkedIn https://www.linkedin.com/in/basmaelwazzan/), location "Egypt · working remotely".
- Right: form (name, email, project type select, budget select optional, message). Server action → Resend. Success state animates in; errors inline; a11y-labeled.

## 5. Bilingual & RTL — this is a showcase of her skill, so do it perfectly

- `<html lang="ar" dir="rtl">` set from the locale segment; every layout uses logical properties; icons that imply direction (arrows) flip via `rtl:rotate-180` or `rtl:-scale-x-100`.
- **Animations mirror in RTL**: any `x` translation is multiplied by `dir === 'rtl' ? -1 : 1` through a single `useDirection()` hook; marquee reverses; horizontal-scroll sections scroll the other way.
- Arabic copy is **written, not translated** — natural Egyptian-neutral MSA, short sentences, no machine-translation tone. Numerals: use Western digits (0-9) in both locales for consistency with the product screens.
- Typography: Arabic body line-height ≥ 1.8; headings letter-spacing 0 in Arabic (never negative tracking on Arabic); font-size bump of ~5% in AR for equal optical size.
- Language switch keeps the route (`/en/work/indstrz` ⇄ `/ar/work/indstrz`) and is a real `<a>` for crawlers.
- `hreflang` + `x-default` alternates in metadata; separate OG images per locale.

## 6. Motion system — rules

- One easing family: `power3.out` (GSAP) / `[0.22, 1, 0.36, 1]` (Framer). Durations 0.6–1.0 s for reveals, 0.25 s for micro.
- Transforms + opacity only. No animating `top/left/width/height`. `will-change` applied just-in-time.
- Every ScrollTrigger is created inside `useGSAP` with proper cleanup and `ScrollTrigger.refresh()` after images load and route changes.
- Lenis + ScrollTrigger integration via `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker.add`.
- `prefers-reduced-motion`: a single `useReducedMotion()` gate disables preloader, parallax, pins, smooth scroll, and reduces reveals to a 200 ms fade.
- Custom cursor: desktop pointer devices only (`(hover: hover) and (pointer: fine)`), mix-blend-mode difference, grows on interactive elements, shows "View" over project cards, hidden over the contact form.
- Page transitions: Framer `AnimatePresence` in a client `template.tsx`; exit = curtain wipe in project accent color when navigating into a case study, plain fade otherwise. Scroll resets to top after the exit completes.
- 60 fps target; verify with the Performance panel — no long tasks > 50 ms on scroll.

## 7. Visual direction

- **Aesthetic**: editorial minimal. Her projects are colorful and dark-heavy, so the portfolio shell is **neutral** — near-black `#0B0B0C` / off-white `#F6F5F2` — with a single accent `[TODO designer's pick — default warm amber #E8B04B]`. Project accent colors appear only on hover and inside case studies.
- Grid: 12 columns, max-width 1440, gutter 24 (mobile 16). Spacing scale 4/8/12/16/24/32/48/64/96/128/192.
- Type scale: display / h1 / h2 / h3 / body-lg / body / caption using `clamp()`. Oversized headings, generous whitespace, small mono-ish captions (use the body font at 12–13 px uppercase with tracking in EN only).
- Grain overlay at 4–6% opacity (SVG feTurbulence, fixed, pointer-events none).
- Cards: 1 px border at 8% fg opacity, radius 20, no heavy shadows.

## 8. Performance, accessibility, SEO — hard requirements

- Lighthouse ≥ 90 on all four categories for Home, Work, one case study, About — in both locales, mobile preset.
- LCP element is the hero text, not an image. Hero images `priority`; everything else lazy.
- Every image has width/height (no CLS), blur placeholder, and AVIF/WebP via `next/image`.
- Semantic landmarks, one `<h1>` per page, visible focus rings (custom, on-brand), skip-to-content link, keyboard-operable menu/filters/language switch, `aria-current` on nav.
- Color contrast ≥ 4.5:1 for body text in both themes.
- `metadataBase`, canonical, OG/Twitter cards, sitemap with both locales, robots.
- Font loading: `next/font` with subsets; no external font CSS.
- Bundle: GSAP plugins registered once in a client provider; Framer Motion imported from `motion/react` (tree-shakable); no moment/lodash-style heavy deps.

## 9. Execution plan — do it in this order, commit after each

1. **Scaffold**: `create-next-app` (TS, Tailwind, App Router, src dir, eslint), add next-intl, next-themes, gsap, lenis, motion, split-type, zod, react-hook-form, resend, @vercel/analytics. Set up `[locale]` routing, fonts, theme, global CSS tokens (light/dark), grain overlay. Commit: `chore: scaffold`.
2. **Content layer**: zod schemas, `src/content/projects/*.ts` for all 9, `src/content/site.ts` (name, bio, socials, certs), `messages/en.json` + `messages/ar.json`. Process assets: copy + rename screenshots into `public/projects/<slug>/`, rotate the ITI cert, generate blur placeholders. Commit: `feat: content model and assets`.
3. **Motion infrastructure**: `SmoothScrollProvider` (Lenis + GSAP ticker), `useGSAP` helpers, `useDirection`, `useReducedMotion`, `RevealText`, `RevealImage`, `Magnetic`, `Cursor`, `PageTransition`, `Preloader`. Commit: `feat: motion system`.
4. **Layout**: Header (sticky/hide-on-scroll, language + theme switch), mobile menu, Footer. Commit.
5. **Home** — all sections. Commit.
6. **Work + case study template** — `DeviceFrame`, gallery layouts, comparison block, next-project footer, per-project OG image route. Commit.
7. **About + Contact** — certifications, process, form with server action. Commit.
8. **SEO + a11y pass** — metadata, sitemap, robots, JSON-LD, hreflang, focus states, skip link, axe check. Commit.
9. **Performance pass** — Lighthouse both locales, fix LCP/CLS, reduce JS, verify 60 fps scroll. Commit.
10. **QA** — Playwright smoke test over every route × locale × theme; RTL visual check of every page at 375 / 768 / 1024 / 1440. Write `README.md` (how to run, how to add a project, how to edit copy) and finalize `TODO.md`. Commit: `docs: readme and todo`.

Report at the end with: what's built, Lighthouse numbers, the exact list of `[TODO]` items the designer still owes, and how to deploy to Vercel.
