import type { Metadata } from 'next'
import { locales, type Locale } from '@/i18n/routing'

/**
 * Canonical origin. Vercel exposes the deployment host at build time; falls
 * back to localhost so `next build` works before a domain exists.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

/**
 * Canonical + hreflang set for a path.
 * `path` is locale-free, e.g. "/work/indstrz".
 */
export function buildAlternates(
  path: string,
  locale: string,
): Metadata['alternates'] {
  const clean = path === '/' ? '' : path
  const languages = Object.fromEntries(
    locales.map((code) => [code, `/${code}${clean}`]),
  ) as Record<Locale, string>

  return {
    canonical: `/${locale}${clean}`,
    languages: {
      ...languages,
      'x-default': `/${locales[0]}${clean}`,
    },
  }
}

/** Absolute URL for a locale-free path. */
export function absoluteUrl(path: string, locale: string) {
  return `${siteUrl}/${locale}${path === '/' ? '' : path}`
}
