import { test as base, expect } from '@playwright/test'

/**
 * Shared test fixture.
 *
 * Marks the intro as already seen. It is a once-per-session animation that
 * locks scrolling for ~1.6s; leaving it in would only add flake to tests that
 * are about something else. `preloader.spec.ts` covers it directly.
 */
export const test = base.extend({
  page: async ({ page }, use) => {
    await page.addInitScript(() => {
      try {
        sessionStorage.setItem('bw:preloaded', '1')
      } catch {
        // Storage blocked — the intro simply plays.
      }
    })

    // Route changes remount the tree through AnimatePresence, so an element
    // located immediately after goto() can be detached a moment later. Wait
    // for the page to settle once, here, instead of sprinkling sleeps.
    const goto = page.goto.bind(page)
    page.goto = async (url, options) => {
      const response = await goto(url, options)
      await page
        .waitForLoadState('networkidle', { timeout: 15_000 })
        .catch(() => {})
      return response
    }

    await use(page)
  },
})

export { expect }
