import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { featuredProjects, otherProjects } from '@/content'
import site from '@/content/site'
import { Hero } from '@/components/sections/hero'
import { CapabilityMarquee } from '@/components/sections/marquee'
import { ProjectCard } from '@/components/ui/project-card'
import { Eyebrow, Section } from '@/components/ui/section'
import { Reveal } from '@/components/motion/reveal'
import { RevealText } from '@/components/motion/reveal-text'
import { Magnetic } from '@/components/motion/magnetic'
import { CertificationBadges } from '@/components/sections/certification-badges'
import { PaletteStrip } from '@/components/sections/hero-visual'

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const typedLocale = locale as Locale

  const t = await getTranslations('home')
  const tw = await getTranslations('work')

  return (
    <>
      <Hero locale={typedLocale} />

      {/* Selected work ---------------------------------------------------- */}
      <Section id="work" className="pt-8 md:pt-12">
        <div className="container-page">
          <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>{t('selectedWorkEyebrow')}</Eyebrow>
              <RevealText as="h2" className="text-h2 max-w-[16ch]">
                {t('selectedWorkTitle')}
              </RevealText>
            </div>
            <Reveal from="bottom" distance={16}>
              <p className="max-w-[42ch] text-fg-muted">
                {t('selectedWorkLead')}
              </p>
            </Reveal>
          </div>

          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {featuredProjects.map((project, index) => (
              <Reveal
                key={project.slug}
                from="bottom"
                distance={32}
                delay={(index % 2) * 0.08}
                // Alternating offset gives the grid an editorial rhythm
                // instead of four cards landing on one hard line.
                className={index % 2 === 1 ? 'md:mt-16' : undefined}
              >
                <ProjectCard
                  project={project}
                  locale={typedLocale}
                  variant="feature"
                  priority={index === 0}
                  index={index}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CapabilityMarquee locale={typedLocale} />

      {/* About teaser ----------------------------------------------------- */}
      <Section>
        <div className="container-page grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Eyebrow>{t('aboutEyebrow')}</Eyebrow>
            <RevealText as="h2" className="text-h2">
              {t('aboutTitle')}
            </RevealText>
          </div>

          <div className="md:col-span-7">
            <Reveal from="bottom" distance={20}>
              <p className="text-body-lg text-fg-muted">
                {site.bio.short[typedLocale]}
              </p>
            </Reveal>

            <CertificationBadges locale={typedLocale} className="mt-10" />

            <Reveal from="bottom" distance={16} delay={0.1}>
              <Link
                href="/about"
                data-cursor="hover"
                className="mt-10 inline-flex items-center gap-2 border-b border-line-strong pb-1 text-[1.0625rem] transition-colors hover:border-accent hover:text-accent"
              >
                {t('aboutCta')}
                <svg
                  viewBox="0 0 16 16"
                  className="icon-directional size-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M2 8h12M9 3l5 5-5 5" />
                </svg>
              </Link>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Remaining projects ----------------------------------------------- */}
      <Section className="border-t border-line">
        <div className="container-page">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>{t('moreWorkEyebrow')}</Eyebrow>
              <RevealText as="h2" className="text-h2">
                {t('moreWorkTitle')}
              </RevealText>
            </div>
            <Link
              href="/work"
              data-cursor="hover"
              className="border-b border-line-strong pb-1 text-[1.0625rem] transition-colors hover:border-accent hover:text-accent"
            >
              {t('viewAllWork')} ({tw('count', { count: 9 })})
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project, index) => (
              <Reveal
                key={project.slug}
                from="bottom"
                distance={28}
                delay={(index % 3) * 0.06}
              >
                <ProjectCard
                  project={project}
                  locale={typedLocale}
                  index={index}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Contact CTA ------------------------------------------------------ */}
      <Section className="relative overflow-hidden border-t border-line">
        {/* Warm wash so the page closes on colour rather than on grey. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] opacity-[0.16]"
          style={{
            background:
              'radial-gradient(ellipse 60% 100% at 50% 0%, var(--accent) 0%, transparent 70%)',
          }}
        />
        <div className="relative container-page text-center">
          <Eyebrow className="mx-auto w-fit justify-center">{t('ctaEyebrow')}</Eyebrow>
          <RevealText as="h2" className="text-display mx-auto max-w-[14ch]">
            {t('ctaTitle')}
          </RevealText>
          <Reveal from="bottom" distance={20}>
            <p className="mx-auto mt-6 max-w-[38ch] text-fg-muted">
              {t('ctaLead')}
            </p>
          </Reveal>
          <Reveal from="bottom" distance={16} delay={0.08}>
            <Magnetic className="mt-10">
              <a
                href={`mailto:${site.email}`}
                data-cursor="hover"
                className="inline-flex items-center gap-3 rounded-[var(--radius-pill)] bg-accent px-8 py-4 text-[1.0625rem] font-medium text-accent-fg transition-opacity hover:opacity-90"
              >
                {site.email}
              </a>
            </Magnetic>
          </Reveal>
          <PaletteStrip className="mt-12 justify-center" />
        </div>
      </Section>
    </>
  )
}
