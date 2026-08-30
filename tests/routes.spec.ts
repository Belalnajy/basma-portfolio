import { expect, test } from './base'

const LOCALES = ['en', 'ar'] as const
const SLUGS = [
  'indstrz', 'bilqalam', 'medicta', 'sf-shopping',
  'ns-motors', 'waferlee', 'journal-rs', 'uduipa', 'kmbc',
]

const PAGES = ['', '/work', '/about', '/contact']

test.describe('routing', () => {
  test('root redirects into a locale', async ({ page }) => {
    const response = await page.goto('/')
    expect(response?.ok()).toBeTruthy()
    expect(page.url()).toMatch(/\/(en|ar)$/)
  })

  for (const locale of LOCALES) {
    for (const path of PAGES) {
      test(`${locale}${path || '/'} renders`, async ({ page }) => {
        const response = await page.goto(`/${locale}${path}`)
        expect(response?.status(), `${locale}${path} status`).toBe(200)
        await expect(page.locator('h1')).toHaveCount(1)
        await expect(page.locator('h1')).not.toBeEmpty()
      })
    }

    test(`${locale}: every project page renders`, async ({ page }) => {
      for (const slug of SLUGS) {
        const response = await page.goto(`/${locale}/work/${slug}`)
        expect(response?.status(), `${slug} status`).toBe(200)
        await expect(page.locator('h1')).toHaveCount(1)
      }
    })
  }

  test('unknown path returns 404', async ({ page }) => {
    const response = await page.goto('/en/definitely-not-a-page')
    expect(response?.status()).toBe(404)
  })

  test('sitemap lists both locales for every route', async ({ request }) => {
    const xml = await (await request.get('/sitemap.xml')).text()
    for (const slug of SLUGS) {
      expect(xml).toContain(`/en/work/${slug}`)
      expect(xml).toContain(`/ar/work/${slug}`)
    }
    expect(xml).toContain('/en/about')
    expect(xml).toContain('/ar/contact')
  })

  test('robots points at the sitemap', async ({ request }) => {
    const body = await (await request.get('/robots.txt')).text()
    expect(body).toContain('Sitemap:')
  })
})
