# Basma El-Wazzan — Portfolio

Bilingual (English / Arabic, full RTL) portfolio for a UI/UX designer, built
with Next.js 16, Tailwind v4 and next-intl.

## Running it

```bash
npm install
npm run dev          # http://localhost:3000 → redirects to /en or /ar
```

```bash
npm run build        # processes assets, then builds
npm start            # serve the production build
npm test             # Playwright: 149 tests, desktop + mobile
npm run test:full    # build, then test
npm run lint         # ESLint
npm run typecheck    # tsc --noEmit
```

> After `npm run build`, restart `npm start` before running tests — otherwise
> the server keeps serving the previous build.

## How it is organised

```
content/
  raw/          Original screenshots the designer supplied, plus certificates.
  live/         2x captures taken from each project's live site (committed).
scripts/
  capture-live.mjs    Screenshots the live sites. `npm run capture`
  process-assets.mjs  Publishes assets + builds the image manifest. `npm run assets`
src/
  app/[locale]/       Routes. Every page is statically generated per locale.
  content/            Typed, zod-validated project and site data.
    generated/        Image manifest — auto-generated, do not edit.
  components/
    motion/           Lenis + GSAP + reveal primitives.
    sections/         Page sections.
    ui/               Device frames, cards, lightbox.
  i18n/               Locale config, navigation helpers, request config.
messages/             en.json / ar.json — kept at exact key parity.
tests/                Routing, i18n, content, interaction, a11y, design.
```

## Adding or editing a project

1. Drop screenshots in `content/live/<slug>/` (or add the site to
   `scripts/capture-live.mjs` and run `npm run capture`).
2. `npm run assets` — republishes images and regenerates the manifest.
3. Create `src/content/projects/<slug>.ts` and export it from
   `src/content/index.ts`.

The content is zod-validated at module load, so a missing translation, an
unknown image key or a malformed colour fails the build rather than shipping.

## Editing copy

Interface strings live in `messages/en.json` and `messages/ar.json`; project
and biography copy lives in `src/content/`. Arabic is written, not translated —
a test fails if an Arabic string is a copy of its English counterpart.

## Things worth knowing

- **RTL is structural, not a flip.** Layout uses logical properties only, and
  every horizontal animation is multiplied by a direction sign so motion
  mirrors. Arabic drops the negative letter-spacing and gains leading; those
  rules live inside the `text-*` utilities so they win over the Latin defaults.
- **Content never depends on JavaScript to be visible.** Reveal animations
  apply their hidden state in a layout effect on the client, so the server HTML
  is plain, readable content.
- **Images are never displayed past their captured resolution.** The manifest
  records each source width and `DeviceFrame` caps the display size, which is
  why a few remaining chat-compressed screenshots still look acceptable.
- **`prefers-reduced-motion` disables** the intro, smooth scrolling, parallax
  and every reveal.
- **Colour contrast is measured, not guessed.** Case-study heroes are painted
  in each project's own palette, so text on them is derived from that palette
  and verified per project by the accessibility tests.

## Deploying

Vercel, with `vercel.json` already configured. Set the environment variables
listed in `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — canonical origin for metadata, sitemap and OG images.
- `RESEND_API_KEY` and `CONTACT_FROM` — contact form delivery. Without them the
  form shows a `mailto:` fallback instead of losing the message.

See `TODO.md` for the content items still outstanding.
