'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import type { Project } from '@/content/schema'
import type { Locale } from '@/i18n/routing'
import { images } from '@/content/generated/images'

export function NextProject({
  project,
  locale,
}: {
  project: Project
  locale: Locale
}) {
  const t = useTranslations('project')
  const cover = images[project.cover]

  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor="view"
      data-cursor-label={t('viewProject')}
      className="group relative block overflow-hidden border-t border-line"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background: `linear-gradient(180deg, ${project.palette.accent}18, transparent 70%)`,
        }}
      />

      <div className="container-page relative flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-24">
        <div>
          <p className="label-eyebrow">{t('nextProject')}</p>
          <h2 className="text-h1 mt-3 max-w-[16ch] transition-transform duration-700 ease-[var(--ease-brand)] group-hover:-translate-y-1">
            {project.title[locale]}
          </h2>
          <span className="mt-6 inline-flex items-center gap-2 text-[1.0625rem] text-fg-muted transition-colors group-hover:text-fg">
            {t('viewProject')}
            <svg
              viewBox="0 0 16 16"
              className="icon-directional size-3.5 transition-transform duration-500 group-hover:translate-x-1.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M2 8h12M9 3l5 5-5 5" />
            </svg>
          </span>
        </div>

        <div
          className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-[var(--radius-card)] border border-line md:w-[22rem]"
          style={{ backgroundColor: project.palette.bg }}
        >
          <Image
            src={cover.src}
            alt=""
            fill
            sizes="(max-width: 768px) 92vw, 22rem"
            placeholder="blur"
            blurDataURL={cover.blurDataURL}
            className="object-cover object-top transition-transform duration-[900ms] ease-[var(--ease-brand)] group-hover:scale-[1.05]"
          />
        </div>
      </div>
    </Link>
  )
}
