'use client'

import { useTranslations } from 'next-intl'
import site from '@/content/site'
import type { Locale } from '@/i18n/routing'
import { RevealText } from '@/components/motion/reveal-text'
import { Reveal } from '@/components/motion/reveal'

export function Hero({ locale }: { locale: Locale }) {
  const t = useTranslations('home')

  return (
    <section className="relative flex min-h-[calc(100dvh-var(--header-h))] items-center overflow-hidden">
      {/* Single slow gradient bloom — transform/opacity only. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-1/4 start-[-10%] size-[42rem] rounded-full opacity-[0.16] blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, var(--accent) 0%, transparent 68%)',
        }}
      />

      <div className="container-page relative w-full py-16 md:py-24">
        <Reveal from="bottom" distance={16}>
          <p className="label-eyebrow">
            {site.role[locale]} · {site.location[locale]}
          </p>
        </Reveal>

        {/* The display size lives on the <h1> so `ch` resolves against it —
            on an unsized element it would resolve against the 16px body size
            and clamp the heading to a ~150px column. */}
        <h1 className="text-display mt-6 max-w-[15ch]">
          <RevealText as="span" className="block" immediate delay={0.1}>
            {t('heroLine1')}
          </RevealText>
          <RevealText
            as="span"
            className="block text-fg-muted"
            immediate
            delay={0.22}
          >
            {t('heroLine2')}
          </RevealText>
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <RevealText
            as="p"
            className="text-body-lg max-w-[46ch] text-fg-muted"
            immediate
            delay={0.4}
          >
            {t('heroLead')}
          </RevealText>

          {site.availability ? (
            <Reveal delay={0.6} from="bottom" distance={12}>
              <span className="inline-flex items-center gap-2.5 rounded-[var(--radius-pill)] border border-line px-4 py-2 text-[0.875rem] text-fg-muted">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                {site.availability[locale]}
              </span>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  )
}
