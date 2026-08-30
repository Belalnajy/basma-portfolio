'use client'

import { useTranslations } from 'next-intl'
import type { Project } from '@/content/schema'
import type { Locale } from '@/i18n/routing'
import { pad } from '@/lib/utils'
import { Eyebrow } from '@/components/ui/section'
import { Reveal } from '@/components/motion/reveal'
import { RevealText } from '@/components/motion/reveal-text'

export function ProjectProcess({
  project,
  locale,
}: {
  project: Project
  locale: Locale
}) {
  const t = useTranslations('project')
  if (project.process.length === 0) return null

  return (
    <section className="border-t border-line py-20 md:py-28">
      <div className="container-page">
        <Eyebrow>{t('process')}</Eyebrow>

        <ol className="mt-8 md:mt-12">
          {project.process.map((step, index) => (
            <li key={step.title.en} className="border-t border-line">
              <Reveal from="bottom" distance={24}>
                <div className="grid gap-4 py-10 md:grid-cols-12 md:gap-8 md:py-14">
                  <div className="md:col-span-2">
                    <span
                      className="text-h3 tabular-nums"
                      style={{ color: project.palette.accent }}
                    >
                      {pad(index + 1)}
                    </span>
                    <span className="sr-only">
                      {t('stepOf', {
                        current: index + 1,
                        total: project.process.length,
                      })}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <RevealText as="h3" className="text-h3 text-balance">
                      {step.title[locale]}
                    </RevealText>
                  </div>

                  <div className="md:col-span-6">
                    <p className="text-body-lg text-fg-muted">
                      {step.body[locale]}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
