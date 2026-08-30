'use client'

import { useTranslations } from 'next-intl'
import type { Project } from '@/content/schema'
import type { Locale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { meetsAA, readableOn } from '@/lib/utils'
import { DeviceFrame } from '@/components/ui/device-frame'
import { RevealText } from '@/components/motion/reveal-text'
import { Reveal } from '@/components/motion/reveal'
import { gsap, useGsap } from '@/components/motion/use-gsap'
import { usePrefersReducedMotion } from '@/components/motion/reduced-motion'

function MetaItem({
  label,
  value,
  labelColor,
}: {
  label: string
  value: string
  labelColor: string
}) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="label-eyebrow" style={{ color: labelColor }}>
        {label}
      </dt>
      <dd className="text-[0.9375rem]">{value}</dd>
    </div>
  )
}

export function ProjectHero({
  project,
  locale,
}: {
  project: Project
  locale: Locale
}) {
  const t = useTranslations('project')
  const tp = useTranslations('platform')
  const reduced = usePrefersReducedMotion()

  // Gentle parallax on the framed cover as the band scrolls past.
  const parallaxRef = useGsap(
    ({ self }) => {
      if (reduced) return
      const target = self.querySelector<HTMLElement>('[data-parallax]')
      if (!target) return
      gsap.fromTo(
        target,
        { y: 0 },
        {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: self,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        },
      )
    },
    [reduced],
  )

  // 80% of the palette foreground clears 4.5:1 on every project background
  // (5.3:1 on the lightest, Smart & Fast). The accent does not — it drops to
  // 2.8:1 there — so muted text on the band is derived from fg, never accent.
  const mutedOnBand = `${project.palette.fg}cc`

  // The live-site button paints the accent, so its label has to be chosen
  // against the accent rather than assumed.
  const ctaText = readableOn(project.palette.accent, [
    project.palette.bg,
    project.palette.fg,
    '#ffffff',
    '#0b0b0c',
  ])
  const ctaUsesAccent = meetsAA(ctaText, project.palette.accent)

  const heroImage = project.hero ?? project.cover
  const heroAlt =
    project.screens.find((screen) => screen.image === heroImage)?.alt[locale] ??
    project.title[locale]

  const meta = [
    { label: t('client'), value: project.client[locale] },
    { label: t('industry'), value: project.industry[locale] },
    { label: t('platform'), value: tp(project.platform) },
    { label: t('market'), value: project.market[locale] },
    { label: t('role'), value: project.role[locale] },
    ...(project.year
      ? [{ label: t('year'), value: String(project.year) }]
      : []),
    { label: t('tools'), value: project.tools.join(', ') },
    {
      label: t('languages'),
      value: project.productLanguages
        .map((code) => (code === 'ar' ? 'العربية' : 'English'))
        .join(' · '),
    },
  ]

  return (
    <section
      ref={parallaxRef}
      className="relative overflow-hidden"
      style={{
        backgroundColor: project.palette.bg,
        color: project.palette.fg,
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-1/3 end-[-8%] size-[36rem] rounded-full opacity-25 blur-[130px]"
        style={{
          background: `radial-gradient(circle, ${project.palette.accent} 0%, transparent 70%)`,
        }}
      />

      <div className="container-page relative py-16 md:py-24">
        <Link
          href="/work"
          data-cursor="hover"
          className="inline-flex items-center gap-2 text-[0.9375rem] transition-opacity hover:opacity-100"
          style={{ color: mutedOnBand }}
        >
          <svg
            viewBox="0 0 16 16"
            className="icon-directional size-3.5 rotate-180"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M2 8h12M9 3l5 5-5 5" />
          </svg>
          {t('backToWork')}
        </Link>

        <p className="label-eyebrow mt-10" style={{ color: mutedOnBand }}>
          {project.tier === 1 ? t('caseStudy') : t('showcase')}
        </p>

        <RevealText as="h1" className="text-h1 mt-3 max-w-[18ch]" immediate>
          {project.title[locale]}
        </RevealText>

        <Reveal from="bottom" distance={18} delay={0.15}>
          <p
            className="mt-6 max-w-[54ch] text-body-lg"
            style={{ color: mutedOnBand }}
          >
            {project.tagline[locale]}
          </p>
        </Reveal>

        {project.liveUrl ? (
          <Reveal from="bottom" distance={12} delay={0.24}>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="mt-8 inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-[0.9375rem] font-medium"
              style={
                ctaUsesAccent
                  ? { backgroundColor: project.palette.accent, color: ctaText }
                  : // Fall back to the palette's own fg/bg pair, which is
                    // readable by construction, when the accent cannot carry
                    // label text at AA.
                    { backgroundColor: project.palette.fg, color: project.palette.bg }
              }
            >
              {t('liveSite')}
            </a>
          </Reveal>
        ) : null}

        <div data-parallax className="mt-14 will-change-transform md:mt-20">
          <DeviceFrame
            image={project.hero ?? project.cover}
            alt={heroAlt}
            priority
            still
            viewportRatio={16 / 10}
            sizes="(max-width: 768px) 92vw, 76vw"
          />
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t pt-10 md:grid-cols-4"
          style={{ borderColor: `${project.palette.fg}22` }}
        >
          {meta.map((item) => (
            <MetaItem
              key={item.label}
              label={item.label}
              value={item.value}
              labelColor={mutedOnBand}
            />
          ))}
        </dl>
      </div>
    </section>
  )
}
