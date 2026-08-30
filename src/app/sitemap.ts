import type { MetadataRoute } from 'next'
import { getProjectSlugs } from '@/content'
import { locales } from '@/i18n/routing'
import { siteUrl } from '@/lib/metadata'

/** Every route in every locale, cross-linked with hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: '', priority: 1 },
    { path: '/work', priority: 0.9 },
    { path: '/about', priority: 0.8 },
    { path: '/contact', priority: 0.7 },
    ...getProjectSlugs().map((slug) => ({
      path: `/work/${slug}`,
      priority: 0.8,
    })),
  ]

  const lastModified = new Date()

  return paths.flatMap(({ path, priority }) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority,
      alternates: {
        languages: Object.fromEntries(
          locales.map((code) => [code, `${siteUrl}/${code}${path}`]),
        ),
      },
    })),
  )
}
