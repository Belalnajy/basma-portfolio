import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

import { getDirection, routing, type Locale } from '@/i18n/routing'
import { fontDisplay, fontSans } from '@/lib/fonts'
import { buildAlternates, siteUrl } from '@/lib/metadata'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Providers } from '@/components/layout/providers'
import { Grain } from '@/components/ui/grain'
import { PageTransition } from '@/components/motion/page-transition'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) return {}

  const t = await getTranslations({ locale, namespace: 'meta' })

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t('siteTitle'),
      template: t('titleTemplate'),
    },
    description: t('description'),
    alternates: buildAlternates('/', locale),
    openGraph: {
      type: 'website',
      siteName: t('siteTitle'),
      title: t('siteTitle'),
      description: t('description'),
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      url: `${siteUrl}/${locale}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: t('siteTitle'),
      description: t('description'),
    },
    robots: { index: true, follow: true },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()

  // Enables static rendering for this locale segment.
  setRequestLocale(locale)

  const typedLocale = locale as Locale
  const t = await getTranslations({ locale, namespace: 'nav' })

  return (
    <html
      lang={locale}
      dir={getDirection(typedLocale)}
      suppressHydrationWarning
      className={`${fontDisplay.variable} ${fontSans.variable}`}
    >
      <body className="min-h-dvh">
        <NextIntlClientProvider>
          <Providers>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-fg focus:px-5 focus:py-3 focus:text-bg"
            >
              {t('skipToContent')}
            </a>
            <Grain />
            <Header />
            <main id="main" className="pt-[var(--header-h)]">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer locale={typedLocale} />
          </Providers>
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
