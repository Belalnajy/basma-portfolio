import { expect, test } from '@playwright/test'
import { projects } from '../src/content'
import site from '../src/content/site'
import { images } from '../src/content/generated/images'

/**
 * Content-model checks. These run without a browser — they guard the data the
 * pages are built from, so a bad edit fails here rather than shipping.
 */
test.describe('content model', () => {
  test('every project has both languages filled in', () => {
    for (const project of projects) {
      for (const [field, value] of Object.entries(project)) {
        if (
          value &&
          typeof value === 'object' &&
          'en' in value &&
          'ar' in value
        ) {
          const pair = value as { en: string; ar: string }
          expect(pair.en.trim(), `${project.slug}.${field}.en`).not.toBe('')
          expect(pair.ar.trim(), `${project.slug}.${field}.ar`).not.toBe('')

          // Organisation names stay as they are in both languages; every
          // other bilingual field must be written, not copied across.
          const properNoun = field === 'client' || field === 'shortTitle'
          if (!properNoun && pair.en.trim().split(/\s+/).length > 2) {
            expect(
              pair.ar,
              `${project.slug}.${field}: Arabic is identical to English`,
            ).not.toBe(pair.en)
          }
        }
      }
    }
  })

  test('Arabic copy actually contains Arabic script', () => {
    const arabic = /[؀-ۿ]/
    for (const project of projects) {
      expect(arabic.test(project.tagline.ar), `${project.slug} tagline`).toBe(true)
      expect(arabic.test(project.overview.ar), `${project.slug} overview`).toBe(true)
      expect(arabic.test(project.solution.ar), `${project.slug} solution`).toBe(true)
    }
  })

  test('every referenced image exists in the manifest', () => {
    for (const project of projects) {
      expect(images, `${project.slug} cover`).toHaveProperty(project.cover)
      if (project.hero) {
        expect(images, `${project.slug} hero`).toHaveProperty(project.hero)
      }
      for (const screen of project.screens) {
        expect(images, `${project.slug} screen`).toHaveProperty(screen.image)
      }
    }
  })

  test('no image is displayed far past its captured resolution', () => {
    // Frames cap display at 2.4x the source width; anything under ~600px of
    // source is only safe inside a phone frame.
    for (const project of projects) {
      const cover = images[project.cover]
      expect(
        cover.sourceWidth,
        `${project.slug} cover is only ${cover.sourceWidth}px wide`,
      ).toBeGreaterThanOrEqual(300)
    }
  })

  test('slugs and order values are unique', () => {
    const slugs = projects.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    const orders = projects.map((p) => p.order)
    expect(new Set(orders).size).toBe(orders.length)
  })

  test('featured projects are the tier-1 case studies', () => {
    for (const project of projects) {
      if (project.featured) expect(project.tier, project.slug).toBe(1)
    }
    expect(projects.filter((p) => p.featured).length).toBeGreaterThanOrEqual(3)
  })

  test('tier-1 projects carry a real process; tier-2 do not claim one', () => {
    for (const project of projects) {
      if (project.tier === 1) {
        expect(project.process.length, project.slug).toBeGreaterThanOrEqual(3)
      } else {
        expect(project.process.length, project.slug).toBe(0)
      }
    }
  })

  test('every screen has a descriptive alt in both languages', () => {
    for (const project of projects) {
      for (const screen of project.screens) {
        expect(screen.alt.en.length, `${project.slug}/${screen.image}`).toBeGreaterThan(20)
        expect(screen.alt.ar.length, `${project.slug}/${screen.image}`).toBeGreaterThan(20)
      }
    }
  })

  test('live URLs are absolute https', () => {
    for (const project of projects) {
      if (project.liveUrl) {
        expect(project.liveUrl, project.slug).toMatch(/^https:\/\//)
      }
    }
  })

  test('no invented outcome metrics', () => {
    // `outcome` renders as a results claim, so it must stay null until the
    // designer supplies real numbers.
    for (const project of projects) {
      expect(project.outcome, `${project.slug} outcome`).toBeNull()
    }
  })

  test('site profile is complete', () => {
    expect(site.email).toMatch(/^[^@]+@[^@]+\.[^@]+$/)
    expect(site.socials.length).toBeGreaterThanOrEqual(2)
    for (const social of site.socials) {
      expect(social.url).toMatch(/^https:\/\//)
    }
    expect(site.certifications.length).toBeGreaterThanOrEqual(2)
    expect(site.experience.length).toBeGreaterThanOrEqual(1)
    expect(site.education.length).toBeGreaterThanOrEqual(1)
    expect(site.bio.long.length).toBeGreaterThanOrEqual(2)
  })
})
