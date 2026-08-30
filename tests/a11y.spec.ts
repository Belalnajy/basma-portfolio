import AxeBuilder from '@axe-core/playwright'
import { expect, test } from './base'

const ROUTES = [
  '/en',
  '/ar',
  '/en/work',
  '/ar/work',
  '/en/about',
  '/ar/about',
  '/en/contact',
  '/ar/contact',
]

const SLUGS = [
  'indstrz', 'bilqalam', 'medicta', 'sf-shopping',
  'ns-motors', 'waferlee', 'journal-rs', 'uduipa', 'kmbc',
]

test.describe('accessibility', () => {
  for (const route of ROUTES) {
    test(`${route} has no serious axe violations`, async ({ page }) => {
      await page.goto(route)
      await page.waitForTimeout(900)

      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()

      const serious = violations.filter((v) =>
        ['serious', 'critical'].includes(v.impact ?? ''),
      )
      const report = serious
        .map((v) => `${v.id} (${v.impact}) x${v.nodes.length}: ${v.help}`)
        .join('\n')
      expect(serious, `\n${report}`).toEqual([])
    })
  }

  // Case-study heroes are painted in each project's own palette, so contrast
  // has to be checked per project rather than once for the shared shell.
  for (const slug of SLUGS) {
    test(`case study ${slug} is accessible in both themes`, async ({ page }) => {
      for (const theme of ['dark', 'light'] as const) {
        await page.addInitScript((value) => {
          try {
            localStorage.setItem('theme', value)
          } catch {
            // Storage blocked — the default theme is used.
          }
        }, theme)
        await page.goto(`/en/work/${slug}`)
        await page.waitForTimeout(700)

        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .analyze()
        const serious = violations.filter((v) =>
          ['serious', 'critical'].includes(v.impact ?? ''),
        )
        const report = serious
          .flatMap((v) =>
            v.nodes.slice(0, 3).map(
              (n) => `${v.id}: ${n.html.slice(0, 100).replace(/\s+/g, ' ')}`,
            ),
          )
          .join('\n')
        expect(serious, `\n${slug} (${theme})\n${report}`).toEqual([])
      }
    })
  }

  test('every image carries alt text', async ({ page }) => {
    for (const route of ['/en/work/indstrz', '/ar/work/bilqalam', '/en/about']) {
      await page.goto(route)
      await page.waitForTimeout(500)
      const missing = await page.locator('img:not([alt])').count()
      expect(missing, `${route} has ${missing} images without alt`).toBe(0)
    }
  })

  test('skip link is reachable and targets main', async ({ page }) => {
    await page.goto('/en')
    await page.keyboard.press('Tab')
    const focused = page.locator(':focus')
    await expect(focused).toHaveText(/skip to content/i)
    await expect(focused).toHaveAttribute('href', '#main')
    await expect(page.locator('#main')).toBeVisible()
  })

  test('navigation is keyboard operable', async ({ page }, testInfo) => {
    // The header nav only exists at md and above; the mobile equivalent is
    // covered by the mobile-menu test in interaction.spec.ts.
    test.skip(testInfo.project.name === 'mobile', 'desktop navigation only')
    await page.goto('/en')
    // Tab through the header and confirm focus lands on the nav links.
    const reached: string[] = []
    for (let i = 0; i < 12; i += 1) {
      await page.keyboard.press('Tab')
      const label = await page
        .locator(':focus')
        .innerText()
        .catch(() => '')
      if (label) reached.push(label.trim())
    }
    expect(reached.join(' | ')).toMatch(/Work/)
    expect(reached.join(' | ')).toMatch(/About/)
  })

  test('active nav item is marked for assistive tech', async ({ page }) => {
    await page.goto('/en/about')
    await expect(
      page.locator('nav a[aria-current="page"]').first(),
    ).toHaveText('About')
  })

  test('focus is visible on interactive elements', async ({ page }) => {
    await page.goto('/en/contact')
    const field = page.getByLabel('Your name')
    await field.focus()
    const outline = await field.evaluate((el) => {
      const s = getComputedStyle(el)
      return { width: s.outlineWidth, style: s.outlineStyle, shadow: s.boxShadow }
    })
    const hasIndicator =
      (outline.style !== 'none' && parseFloat(outline.width) > 0) ||
      outline.shadow !== 'none'
    expect(hasIndicator, JSON.stringify(outline)).toBe(true)
  })
})
