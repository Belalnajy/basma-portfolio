'use client'

import { useTranslations } from 'next-intl'
import type { Project } from '@/content/schema'
import type { Locale } from '@/i18n/routing'
import { images } from '@/content/generated/images'
import { cn } from '@/lib/utils'
import { DeviceFrame } from '@/components/ui/device-frame'
import { Eyebrow } from '@/components/ui/section'
import { Reveal } from '@/components/motion/reveal'
import { RevealText } from '@/components/motion/reveal-text'

/**
 * Screen gallery.
 *
 * Phone captures are grouped into rows of up to three so a mobile project
 * reads as a flow rather than a column of isolated screens; web captures take
 * the full column width. `feature` screens always get their own row.
 */
export function ProjectGallery({
  project,
  locale,
}: {
  project: Project
  locale: Locale
}) {
  const t = useTranslations('project')

  type Row = { kind: 'single' | 'phones'; items: Project['screens'] }
  const rows: Row[] = []

  for (const screen of project.screens) {
    const asset = images[screen.image]
    const isPhone = asset.frame.startsWith('mobile')
    const last = rows[rows.length - 1]

    if (isPhone && !screen.feature && last?.kind === 'phones' && last.items.length < 3) {
      last.items.push(screen)
    } else if (isPhone && !screen.feature) {
      rows.push({ kind: 'phones', items: [screen] })
    } else {
      rows.push({ kind: 'single', items: [screen] })
    }
  }

  return (
    <section className="border-t border-line py-20 md:py-28">
      <div className="container-page">
        <Eyebrow>{t('screens')}</Eyebrow>
        <RevealText as="h2" className="text-h2 max-w-[18ch]">
          {project.solution[locale]}
        </RevealText>

        <div className="mt-14 flex flex-col gap-20 md:mt-20 md:gap-28">
          {rows.map((row, rowIndex) => (
            <Reveal key={rowIndex} from="bottom" distance={32}>
              {row.kind === 'phones' ? (
                <div
                  className={cn(
                    'grid items-start gap-8 sm:gap-6',
                    row.items.length === 1 && 'sm:max-w-sm sm:mx-auto',
                    row.items.length === 2 && 'sm:grid-cols-2',
                    row.items.length === 3 && 'sm:grid-cols-3',
                  )}
                >
                  {row.items.map((screen) => (
                    <figure key={screen.image} className="flex flex-col gap-4">
                      <DeviceFrame
                        image={screen.image}
                        alt={screen.alt[locale]}
                        sizes="(max-width: 640px) 88vw, 30vw"
                      />
                      {screen.caption ? (
                        <figcaption className="text-caption text-fg-muted">
                          {screen.caption[locale]}
                        </figcaption>
                      ) : null}
                    </figure>
                  ))}
                </div>
              ) : (
                <figure className="grid gap-8 md:grid-cols-12 md:items-center md:gap-12">
                  <div className="md:col-span-8">
                    <DeviceFrame
                      image={row.items[0].image}
                      alt={row.items[0].alt[locale]}
                      sizes="(max-width: 768px) 92vw, 62vw"
                    />
                  </div>
                  {row.items[0].caption ? (
                    <figcaption className="md:col-span-4">
                      <p className="text-body-lg text-fg-muted">
                        {row.items[0].caption[locale]}
                      </p>
                    </figcaption>
                  ) : null}
                </figure>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
