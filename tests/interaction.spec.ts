import { expect, test } from './base'

test.describe('interaction & logic', () => {
  test('platform filter narrows the grid and syncs the URL', async ({ page }) => {
    await page.goto('/en/work')
    const cards = page.locator('article')
    await expect(cards).toHaveCount(9)

    await page.getByRole('button', { name: /^Mobile/ }).click()
    await page.waitForURL('**/work?platform=mobile')
    await expect(cards).toHaveCount(1)

    // A shared filtered URL restores the same view.
    await page.goto('/en/work?platform=web')
    await expect(cards).toHaveCount(7)

    await page.getByRole('button', { name: /^All/ }).click()
    await expect(cards).toHaveCount(9)
  })

  test('an unknown filter value falls back to all', async ({ page }) => {
    await page.goto('/en/work?platform=nonsense')
    await expect(page.locator('article')).toHaveCount(9)
  })

  test('a project card navigates to its case study', async ({ page }) => {
    await page.goto('/en/work')
    await page.getByRole('link', { name: /Indstrz/ }).first().click()
    await page.waitForURL('**/work/indstrz')
    await expect(page.locator('h1')).toContainText('Indstrz')
  })

  test('next-project link cycles through every project', async ({ page }) => {
    await page.goto('/en/work/kmbc')
    const next = page.getByRole('link', { name: /Indstrz/ }).last()
    await next.click()
    await page.waitForURL('**/work/indstrz')
  })

  test('live site link opens in a new tab and is rel-safe', async ({ page }) => {
    await page.goto('/en/work/bilqalam')
    const link = page.getByRole('link', { name: /visit live site/i })
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', /noopener/)
    await expect(link).toHaveAttribute('href', 'https://bilqalaminstitute.net/')
  })

  test('lightbox opens, shows the screen and closes on Escape', async ({ page }) => {
    await page.goto('/en/work/waferlee')
    await page.getByRole('button', { name: /^Expand/ }).first().click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog.locator('img')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  })

  test('theme toggle switches and persists across navigation', async ({ page }) => {
    await page.goto('/en')
    const html = page.locator('html')
    // Assert on the theme class alone: other classes (fonts, Lenis) are added
    // at different times, so their order in the attribute is not stable.
    const themeOf = () =>
      html.evaluate((el) => (el.classList.contains('dark') ? 'dark' : 'light'))

    const before = await themeOf()
    await page.getByRole('button', { name: /switch theme/i }).click()
    await expect.poll(themeOf).not.toBe(before)

    const after = await themeOf()
    await page.goto('/en/about')
    await expect.poll(themeOf).toBe(after)
  })

  test('contact form validates before sending', async ({ page }) => {
    await page.goto('/en/contact')
    await page.getByRole('button', { name: /^Send message$/ }).click()
    await expect(page.getByRole('alert').first()).toBeVisible()

    await page.getByLabel('Your name').fill('Test Person')
    await page.getByLabel('Email', { exact: true }).fill('not-an-email')
    await page.getByLabel('Message').fill('short')
    await page.getByRole('button', { name: /^Send message$/ }).click()
    await expect(page.getByText(/valid email/i)).toBeVisible()
  })

  test('contact form surfaces a mailto fallback when sending fails', async ({ page }) => {
    // No RESEND_API_KEY is configured in test, so the action reports a send
    // error — the form must offer the direct address rather than swallow it.
    await page.goto('/en/contact')
    await page.getByLabel('Your name').fill('Test Person')
    await page.getByLabel('Email', { exact: true }).fill('test@example.com')
    await page
      .getByLabel('Message')
      .fill('This is a long enough message to pass validation checks.')
    await page.getByRole('button', { name: /^Send message$/ }).click()
    await expect(
      page.locator('a[href^="mailto:bassmawazzan@gmail.com"]').first(),
    ).toBeVisible({ timeout: 20_000 })
  })

  test('mobile menu opens, navigates and closes', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/en')
    await page.getByRole('button', { name: /open menu/i }).click()
    const menu = page.locator('#mobile-menu')
    await expect(menu).toBeVisible()
    await menu.getByRole('link', { name: 'About' }).click()
    await page.waitForURL('**/about')
    await expect(menu).toBeHidden()
  })
})
