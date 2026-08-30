import { Suspense } from 'react'
import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { projects } from '@/content'
import type { Locale } from '@/i18n/routing'
import { buildAlternates } from '@/lib/metadata'
import { WorkGrid } from '@/components/sections/work-grid'
import { Eyebrow } from '@/components/ui/section'
import { RevealText } from '@/components/motion/reveal-text'
import { Reveal } from '@/components/motion/reveal'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'work' })
  return {
    title: t('title'),
    description: t('lead'),
    alternates: buildAlternates('/work', locale),
    openGraph: { title: t('title'), description: t('lead') },
  }
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('work')

  return (
    <div className="container-page py-16 md:py-24">
      <header className="mb-12 md:mb-16">
        <Eyebrow>{t('eyebrow')}</Eyebrow>
        <RevealText as="h1" className="text-h1 max-w-[14ch]" immediate>
          {t('title')}
        </RevealText>
        <Reveal from="bottom" distance={16} delay={0.15}>
          <p className="mt-6 max-w-[52ch] text-body-lg text-fg-muted">
            {t('lead')}
          </p>
        </Reveal>
      </header>

      {/* useSearchParams needs a Suspense boundary during prerender. */}
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <WorkGrid projects={projects} locale={locale as Locale} />
      </Suspense>
    </div>
  )
}
