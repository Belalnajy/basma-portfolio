# Outstanding items

Everything below needs Basma's input. The site is complete and deployable
without them — each one either has a neutral placeholder or is simply omitted.

## Content to confirm

- [ ] **NS Motors and KMBC are not listed in the CV.** Both sets of screenshots
      came from Basma, but neither project appears in the CV's project list, so
      neither has a year or a confirmed role. Confirm they are hers (and supply
      dates), or remove them from `src/content/projects/`.
- [ ] **Smart & Fast — which work is being shown?** The CV describes a
      *Returns & Exchanges Dashboard* (request tracking, approval workflows,
      status management). The screenshots on file are the public corporate site.
      Either confirm the corporate site is also hers, or send the dashboard
      screens and the case study will be rewritten around them.
- [ ] **Projects in the CV with no screenshots** — not on the site yet:
      Rabzan (website + dashboard), Medivault (medical articles platform),
      Monks (ITI graduation project), Shoghl Beity (blue-collar job platform).
      Send screens for any of these and they can be added.
- [ ] **Journal of Research & Studies has no live URL.** The CV calls it a
      freelance project for a Saudi university. If it is published, send the URL.
- [ ] **motorksa.org does not respond.** The NS Motors link is in the content but
      the site timed out on every attempt, so its screenshots could not be
      re-captured at high resolution. Confirm the correct URL.

## Assets

- [ ] **Portrait photo** for the About page. A monogram placeholder is shown
      until one is supplied — drop the file in and update `src/content/site.ts`.
- [ ] **Figma exports for Medicta, the Indstrz mobile app, NS Motors and the
      Journal.** These have no reachable live site, so they still use the
      original chat-compressed screenshots (some only ~230px wide). The layout
      caps how far they are scaled, so they are presentable, but 2x exports
      from Figma would visibly sharpen them. Everything else is now captured
      from the live sites at 2x.

## Optional

- [ ] Real outcome metrics per project (users, conversion, launch results).
      The `outcome` field is deliberately empty rather than invented — the
      section does not render at all unless it is filled in.
- [ ] A preferred brand accent colour. The site currently uses a warm amber
      (`--accent` in `src/app/globals.css`).

## Before deploying

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain (see `.env.example`).
- [ ] Add `RESEND_API_KEY` and a verified `CONTACT_FROM` sender, or the contact
      form falls back to a mailto: link.
