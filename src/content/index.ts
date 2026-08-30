import type { Locale } from '@/i18n/routing'
import type { Localized, Platform, Project } from './schema'

import bilqalam from './projects/bilqalam'
import indstrz from './projects/indstrz'
import journalRs from './projects/journal-rs'
import kmbc from './projects/kmbc'
import medicta from './projects/medicta'
import nsMotors from './projects/ns-motors'
import sfShopping from './projects/sf-shopping'
import uduipa from './projects/uduipa'
import waferlee from './projects/waferlee'

export type { Project, Screen, Localized, Platform } from './schema'
export { default as site } from './site'

/** Every project, in presentation order. */
export const projects: Project[] = [
  indstrz,
  bilqalam,
  medicta,
  sfShopping,
  nsMotors,
  waferlee,
  journalRs,
  uduipa,
  kmbc,
].sort((a, b) => a.order - b.order)

export const featuredProjects = projects.filter((p) => p.featured)
export const otherProjects = projects.filter((p) => !p.featured)

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getProjectSlugs(): string[] {
  return projects.map((p) => p.slug)
}

/** The project after `slug`, wrapping around to the first. */
export function getNextProject(slug: string): Project {
  const index = projects.findIndex((p) => p.slug === slug)
  return projects[(index + 1) % projects.length]
}

/** Reads one side of a bilingual string. */
export function t(value: Localized, locale: Locale): string {
  return value[locale]
}

export const platforms = ['all', 'web', 'mobile', 'web-mobile'] as const
export type PlatformFilter = (typeof platforms)[number]

export function isPlatformFilter(value: string): value is PlatformFilter {
  return (platforms as readonly string[]).includes(value)
}

export function filterByPlatform(
  list: Project[],
  filter: PlatformFilter,
): Project[] {
  if (filter === 'all') return list
  return list.filter((p) => p.platform === filter)
}

/** Count per filter, used to label and disable the filter chips. */
export function platformCounts(list: Project[]): Record<PlatformFilter, number> {
  return {
    all: list.length,
    web: list.filter((p) => p.platform === 'web').length,
    mobile: list.filter((p) => p.platform === 'mobile').length,
    'web-mobile': list.filter((p) => p.platform === 'web-mobile').length,
  }
}

export const platformOrder: Platform[] = ['web', 'mobile', 'web-mobile']
