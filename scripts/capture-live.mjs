#!/usr/bin/env node
/**
 * Captures high-resolution screenshots from the projects' live sites.
 *
 * The designer's original screenshots came through a lossy chat pipeline and
 * several were only ~230px wide. These captures replace them at 2x device
 * scale so the case studies hold up on a retina display.
 *
 * Run with: npm run capture
 */
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from '@playwright/test'
import sharp from 'sharp'

const OUT = path.join(process.cwd(), 'content', 'live')

/** width x height of the desktop capture viewport (before 2x scaling). */
const DESKTOP = { width: 1440, height: 900 }
const PHONE = { width: 390, height: 844 }

const SITES = [
  {
    slug: 'indstrz',
    origin: 'https://indstrz.com',
    shots: [
      { name: 'web-home', path: '/en', mode: 'hero' },
      { name: 'web-home-full', path: '/en', mode: 'full' },
      { name: 'web-vendors', path: '/en/vendors', mode: 'full' },
      { name: 'web-products', path: '/en/products', mode: 'full' },
      { name: 'web-blog', path: '/en/blog', mode: 'full' },
    ],
  },
  {
    slug: 'bilqalam',
    origin: 'https://bilqalaminstitute.net',
    shots: [
      { name: 'home', path: '/', mode: 'hero' },
      { name: 'home-full', path: '/', mode: 'full' },
      { name: 'courses', path: '/our_courses/', mode: 'full' },
      { name: 'login', path: '/login/', mode: 'hero' },
      { name: 'about', path: '/about/', mode: 'full' },
      { name: 'phone-home', path: '/', mode: 'phone' },
    ],
  },
  {
    slug: 'sf-shopping',
    origin: 'https://smart-fast.com',
    shots: [
      { name: 'home', path: '/', mode: 'hero' },
      { name: 'home-full', path: '/', mode: 'full' },
      { name: 'about', path: '/about', mode: 'full' },
      { name: 'store', path: '/store', mode: 'full' },
      { name: 'invest', path: '/invest', mode: 'full' },
    ],
  },
  {
    slug: 'waferlee',
    origin: 'https://waferlee.ae',
    shots: [
      { name: 'home', path: '/', mode: 'hero' },
      { name: 'home-full', path: '/', mode: 'full' },
      { name: 'deals', path: '/deals', mode: 'full' },
      { name: 'coupons', path: '/coupons', mode: 'full' },
      { name: 'signin', path: '/signin', mode: 'hero' },
    ],
  },
  {
    slug: 'uduipa',
    origin: 'https://uduipa.com',
    shots: [
      { name: 'home', path: '/', mode: 'hero' },
      { name: 'home-full', path: '/', mode: 'full' },
      { name: 'about', path: '/about', mode: 'full' },
      { name: 'universities', path: '/member-universities', mode: 'full' },
      { name: 'verify', path: '/verify-membership', mode: 'hero' },
      { name: 'contact', path: '/contact', mode: 'full' },
    ],
  },
  {
    slug: 'kmbc',
    origin: 'https://www.kmbc-kw.com',
    shots: [
      { name: 'home', path: '/', mode: 'hero' },
      { name: 'home-full', path: '/', mode: 'full' },
      { name: 'phone-home', path: '/', mode: 'phone' },
    ],
  },
]

/**
 * Publish caps. A 2x full-page grab can be 2880x20000 — far more pixels than
 * any layout uses, and ~13MB of PNG per screen in a committed directory.
 */
const MAX_VIEWPORT = 2400
const MAX_LONG = 1600

/** Writes a capture as a capped, progressive JPEG. */
async function writeCapture(outPath, buffer, isPhone) {
  const image = sharp(buffer)
  const meta = await image.metadata()
  const isLong = !isPhone && meta.width / meta.height < 1.15
  const cap = isLong ? MAX_LONG : MAX_VIEWPORT
  await image
    .resize({ width: Math.min(meta.width, cap), withoutEnlargement: true })
    .jpeg({ quality: 92, progressive: true, mozjpeg: true })
    .toFile(outPath)
}

/** Dismiss consent banners and hide floating chat widgets before capturing. */
async function tidy(page) {
  for (const label of [/accept/i, /agree/i, /موافق/, /قبول/, /got it/i]) {
    const btn = page.getByRole('button', { name: label }).first()
    if ((await btn.count().catch(() => 0)) > 0) {
      await btn.click({ timeout: 2000 }).catch(() => {})
    }
  }
  // Floating widgets (WhatsApp bubbles, chat launchers, cookie bars) belong to
  // the live deployment, not the design — they would only add noise.
  await page.addStyleTag({
    content: `
      [class*="whatsapp"], [id*="whatsapp"],
      [class*="chat-widget"], [id*="chat-widget"], [class*="livechat"],
      [class*="cookie"], [id*="cookie"], [class*="consent"],
      iframe[title*="chat" i], iframe[src*="tawk" i], iframe[src*="crisp" i] {
        display: none !important;
      }
      *, *::before, *::after {
        animation-play-state: paused !important;
        transition: none !important;
      }
    `,
  }).catch(() => {})
}

/**
 * Scroll the full height so lazy-loaded images decode before capture.
 *
 * The loop is bounded on both steps and wall-clock: a page that appends
 * content as you scroll (infinite feeds, lazy sections) grows `scrollHeight`
 * faster than the loop consumes it and would never terminate.
 */
async function settle(page) {
  await page
    .evaluate(async () => {
      const step = window.innerHeight
      const started = Date.now()
      const MAX_STEPS = 40
      const MAX_MS = 15000
      let y = 0
      for (let i = 0; i < MAX_STEPS; i += 1) {
        if (Date.now() - started > MAX_MS) break
        if (y >= document.body.scrollHeight) break
        window.scrollTo(0, y)
        y += step
        await new Promise((r) => setTimeout(r, 140))
      }
      window.scrollTo(0, 0)
    })
    .catch(() => {})
  await page.waitForTimeout(900)
  // Give in-flight images a moment, but never block the capture on them.
  await Promise.race([
    page
      .evaluate(() =>
        Promise.all(
          [...document.images]
            .filter((i) => !i.complete)
            .map((i) => new Promise((r) => { i.onload = i.onerror = r })),
        ),
      )
      .catch(() => {}),
    new Promise((r) => setTimeout(r, 6000)),
  ])
}

/** Rejects if `fn` has not settled within `ms`, so a stuck page is skipped. */
function withDeadline(fn, ms) {
  return Promise.race([
    fn(),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`deadline ${ms}ms exceeded`)), ms),
    ),
  ])
}

async function main() {
  const only = process.argv[2]
  const browser = await chromium.launch()
  let ok = 0
  let failed = 0

  for (const site of SITES) {
    if (only && site.slug !== only) continue
    await rm(path.join(OUT, site.slug), { recursive: true, force: true })
    await mkdir(path.join(OUT, site.slug), { recursive: true })

    for (const shot of site.shots) {
      const isPhone = shot.mode === 'phone'
      const context = await browser.newContext({
        viewport: isPhone ? PHONE : DESKTOP,
        deviceScaleFactor: isPhone ? 3 : 2,
        isMobile: isPhone,
        hasTouch: isPhone,
        userAgent: isPhone
          ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
          : undefined,
      })
      const page = await context.newPage()
      page.setDefaultTimeout(20000)
      const url = site.origin + shot.path
      try {
        await withDeadline(async () => {
          await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 })
          await page.waitForTimeout(2500)
          await tidy(page)
          await settle(page)
          const buffer = await page.screenshot({
            fullPage: shot.mode === 'full',
          })
          await writeCapture(
            path.join(OUT, site.slug, `${shot.name}.jpg`),
            buffer,
            isPhone,
          )
        }, 90000)
        console.log(`  ok   ${site.slug}/${shot.name}  <- ${url}`)
        ok += 1
      } catch (error) {
        console.log(`  FAIL ${site.slug}/${shot.name}  ${error.message.split('\n')[0].slice(0, 80)}`)
        failed += 1
      }
      await context.close()
    }
  }

  await browser.close()
  console.log(`\n${ok} captured, ${failed} failed.`)
}

main().catch((e) => { console.error(e); process.exit(1) })
