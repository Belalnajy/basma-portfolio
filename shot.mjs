import { chromium } from '@playwright/test'
const out = process.argv[2]
const browser = await chromium.launch()
const shots = [
  ['en-home',   '/en',               1440, 900, false],
  ['ar-home',   '/ar',               1440, 900, false],
  ['en-work',   '/en/work',          1440, 900, false],
  ['en-case',   '/en/work/indstrz',  1440, 900, true],
  ['ar-case',   '/ar/work/bilqalam', 1440, 900, true],
  ['en-about',  '/en/about',         1440, 900, true],
]
for (const [name, p, w, h, full] of shots) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  await page.addInitScript(() => { try { sessionStorage.setItem('bw:preloaded','1') } catch {} })
  await page.goto('http://localhost:3000' + p, { waitUntil: 'networkidle', timeout: 60000 })
  // Let scroll-triggered reveals run before a full-page capture.
  if (full) {
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight * 0.8) {
        window.scrollTo(0, y); await new Promise(r => setTimeout(r, 320))
      }
      window.scrollTo(0, 0)
    })
    await page.waitForTimeout(1200)
  } else {
    await page.waitForTimeout(1600)
  }
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: full })
  console.log(name, 'ok')
  await ctx.close()
}
await browser.close()
