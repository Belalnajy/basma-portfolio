import { expect, test } from './base'

const VIEWPORTS = [
  { name: 'mobile', width: 375, height: 812 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'laptop', width: 1024, height: 768 },
  { name: 'desktop', width: 1440, height: 900 },
]

const ROUTES = ['/en', '/ar', '/en/work', '/en/work/indstrz', '/ar/work/bilqalam', '/en/about', '/ar/contact']

test.describe('design integrity', () => {
  for (const viewport of VIEWPORTS) {
    test(`no horizontal overflow at ${viewport.name}`, async ({ page }) => {
      await page.setViewportSize(viewport)
      for (const route of ROUTES) {
        await page.goto(route)
        await page.waitForTimeout(500)
        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        )
        expect(
          overflow,
          `${route} at ${viewport.name} overflows by ${overflow}px`,
        ).toBeLessThanOrEqual(1)
      }
    })
  }

  test('content is visible without JavaScript', async ({ browser }) => {
    // Reveal animations must never be the reason content cannot be read.
    const context = await browser.newContext({ javaScriptEnabled: false })
    const page = await context.newPage()
    await page.goto('/en/work/indstrz')
    // Section labels render uppercase via text-transform, so compare
    // case-insensitively against the rendered text.
    const text = (await page.locator('main').innerText()).toLowerCase()
    expect(text).toContain('overview')
    expect(text).toContain('the challenge')
    expect(text).toContain('highlights')
    expect(text.length).toBeGreaterThan(1500)
    await context.close()
  })

  test('below-the-fold content becomes visible on scroll', async ({ page }) => {
    await page.goto('/en/work/indstrz')
    // The last highlight sits far below the fold; if a scroll-triggered
    // reveal fails to fire, it stays at opacity 0 and the copy is unreadable.
    const lastHighlight = page.locator('main li p').last()
    await expect(lastHighlight).toBeAttached()
    // Drive the scroll from the page rather than Playwright's actionability
    // check: Lenis keeps the document moving, which can leave an element
    // momentarily unstable mid-animation.
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await page.waitForTimeout(600)
    await expect(lastHighlight).toBeVisible()
    // Poll rather than sleep: the reveal is driven by ScrollTrigger, whose
    // timing varies with load when the suite runs in parallel.
    await expect
      .poll(
        () =>
          lastHighlight.evaluate((el) =>
            Number(getComputedStyle(el).opacity),
          ),
        { timeout: 10_000 },
      )
      .toBeGreaterThan(0.9)
  })

  test('reduced motion disables the intro and smooth scroll', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' })
    const page = await context.newPage()
    await page.goto('/en')
    await page.waitForTimeout(900)
    // Lenis adds a class to <html> only when smooth scrolling is active.
    await expect(page.locator('html')).not.toHaveClass(/lenis/)
    // Content must be readable immediately, with no reveal state left behind.
    const opacity = await page
      .locator('h1')
      .evaluate((el) => getComputedStyle(el).opacity)
    expect(Number(opacity)).toBe(1)
    await context.close()
  })

  test('images are sized and lazy beyond the first screen', async ({ page }) => {
    await page.goto('/en/work')
    await page.waitForTimeout(700)
    const imgs = await page.locator('img').evaluateAll((nodes) =>
      nodes.map((n) => {
        const img = n as HTMLImageElement
        return {
          src: img.getAttribute('src')?.slice(0, 60),
          width: img.getAttribute('width'),
          height: img.getAttribute('height'),
          sizes: img.getAttribute('sizes'),
          loading: img.getAttribute('loading'),
        }
      }),
    )
    expect(imgs.length).toBeGreaterThan(5)
    for (const img of imgs) {
      // next/image sets either explicit dimensions or a `sizes` for fill.
      expect(
        Boolean((img.width && img.height) || img.sizes),
        `image ${img.src} has no intrinsic size`,
      ).toBe(true)
    }
    expect(imgs.some((i) => i.loading === 'lazy')).toBe(true)
  })

  test('the page does not shift after load', async ({ page }) => {
    await page.goto('/en')
    const shift = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          let total = 0
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries() as PerformanceEntry[]) {
              const e = entry as PerformanceEntry & {
                value: number
                hadRecentInput: boolean
              }
              if (!e.hadRecentInput) total += e.value
            }
          }).observe({ type: 'layout-shift', buffered: true })
          setTimeout(() => resolve(total), 3000)
        }),
    )
    expect(shift, `cumulative layout shift ${shift}`).toBeLessThan(0.1)
  })

  test('typography: Arabic gets looser leading than English', async ({ page }) => {
    await page.goto('/en')
    const en = await page
      .locator('body')
      .evaluate((el) => parseFloat(getComputedStyle(el).lineHeight))
    await page.goto('/ar')
    const ar = await page
      .locator('body')
      .evaluate((el) => parseFloat(getComputedStyle(el).lineHeight))
    expect(ar).toBeGreaterThan(en)
  })

  test('Arabic headings drop the negative letter-spacing', async ({ page }) => {
    await page.goto('/ar/work')
    await expect
      .poll(() =>
        page.locator('h1').evaluate((el) => getComputedStyle(el).letterSpacing),
      )
      .toMatch(/^(normal|0px)$/)
  })

  test('the header hides on scroll down and returns on scroll up', async ({ page }) => {
    await page.goto('/en/work')
    const header = page.getByRole('banner')
    await page.mouse.wheel(0, 1400)
    await page.waitForTimeout(900)
    const hidden = await header.evaluate((el) => el.className.includes('-translate-y-full'))
    expect(hidden).toBe(true)
    await page.mouse.wheel(0, -700)
    await page.waitForTimeout(900)
    const shown = await header.evaluate((el) => el.className.includes('translate-y-0'))
    expect(shown).toBe(true)
  })
})
