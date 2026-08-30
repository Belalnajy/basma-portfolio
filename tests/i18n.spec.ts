import { expect, test } from './base'

test.describe('bilingual behaviour', () => {
  test('html lang and dir follow the locale', async ({ page }) => {
    await page.goto('/en')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr')

    await page.goto('/ar')
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar')
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  })

  test('language switch keeps the current route', async ({ page }) => {
    await page.goto('/en/work/indstrz')
    await page.getByRole('link', { name: /switch to arabic/i }).click()
    await page.waitForURL('**/ar/work/indstrz')
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')

    await page.getByRole('link', { name: /الإنجليزية/ }).click()
    await page.waitForURL('**/en/work/indstrz')
  })

  test('hreflang alternates are emitted for both locales', async ({ page }) => {
    await page.goto('/en/work/bilqalam')
    const hrefs = await page
      .locator('link[rel="alternate"]')
      .evaluateAll((links) =>
        links.map((l) => [
          l.getAttribute('hreflang'),
          l.getAttribute('href'),
        ]),
      )
    const map = Object.fromEntries(hrefs)
    expect(map.en).toContain('/en/work/bilqalam')
    expect(map.ar).toContain('/ar/work/bilqalam')
    expect(map['x-default']).toBeTruthy()
  })

  test('canonical matches the current locale', async ({ page }) => {
    await page.goto('/ar/about')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      /\/ar\/about$/,
    )
  })

  test('Arabic pages contain no untranslated interface copy', async ({ page }) => {
    await page.goto('/ar/work')
    const text = await page.locator('main').innerText()
    // These are UI strings, not brand names — none should survive in Arabic.
    for (const leak of ['Selected projects', 'All projects', 'Case study']) {
      expect(text, `"${leak}" leaked into the Arabic UI`).not.toContain(leak)
    }
  })

  test('no horizontal overflow in either direction', async ({ page }) => {
    for (const path of ['/en', '/ar', '/en/work/indstrz', '/ar/work/bilqalam']) {
      await page.goto(path)
      await page.waitForTimeout(600)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow, `${path} overflows horizontally by ${overflow}px`).toBeLessThanOrEqual(1)
    }
  })
})
