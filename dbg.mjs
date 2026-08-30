import { chromium } from '@playwright/test'
const b = await chromium.launch()
const page = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage()
await page.addInitScript(() => { try { sessionStorage.setItem('bw:preloaded','1') } catch {} })
await page.goto('http://localhost:3000/ar/work', { waitUntil: 'networkidle' })
await page.waitForTimeout(700)
console.log('h1 letterSpacing:', await page.locator('h1').evaluate(el => getComputedStyle(el).letterSpacing))
console.log('h1 classes:', await page.locator('h1').getAttribute('class'))
console.log('h1 lineHeight:', await page.locator('h1').evaluate(el => getComputedStyle(el).lineHeight))
console.log('dir:', await page.evaluate(() => document.documentElement.dir))
console.log('\n--- matching CSS rules for letter-spacing ---')
console.log(await page.locator('h1').evaluate(el => {
  const out = []
  for (const sheet of document.styleSheets) {
    let rules; try { rules = sheet.cssRules } catch { continue }
    for (const r of rules) {
      if (r.style && r.style.letterSpacing && r.selectorText) {
        try { if (el.matches(r.selectorText)) out.push(r.selectorText + ' => ' + r.style.letterSpacing) } catch {}
      }
    }
  }
  return out
}))
await b.close()
