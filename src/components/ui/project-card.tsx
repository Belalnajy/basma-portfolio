'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { images } from '@/content/generated/images'
import type { Project } from '@/content/schema'
import type { Locale } from '@/i18n/routing'
import { cn } from '@/lib/utils'

type ProjectCardProps = {
  project: Project
  locale: Locale
  /** `feature` gets the large editorial treatment used on the home page. */
  variant?: 'feature' | 'compact'
  priority?: boolean
  index?: number
}

export function ProjectCard({
  project,
  locale,
  variant = 'compact',
  priority = false,
  index = 0,
}: ProjectCardProps) {
  const t = useTranslations('project')
  const tp = useTranslations('platform')
  const cover = images[project.cover]
  const isFeature = variant === 'feature'
  const isPhoneCover = cover.frame.startsWith('mobile')

  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor="view"
      data-cursor-label={t('viewProject')}
      className="group block focus-visible:outline-none"
      aria-label={project.title[locale]}
    >
      <article
        className={cn(
          'relative overflow-hidden rounded-[var(--radius-card)] border border-line transition-colors duration-500',
          'group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-bg',
        )}
        style={{ backgroundColor: 'var(--bg-subtle)' }}
      >
        {/* Project accent wash on hover — the only place a project colour
            appears outside its own case study. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `linear-gradient(160deg, ${project.palette.accent}1f, transparent 62%)`,
          }}
        />

        {/* 16:10 matches the viewport captures exactly, so a web cover is
            shown whole rather than cropped in from both sides. */}
        <div
          className="relative aspect-[16/10] overflow-hidden"
          style={{ backgroundColor: project.palette.bg }}
        >
          <Image
            src={cover.src}
            alt=""
            fill
            sizes={
              isFeature
                ? '(max-width: 768px) 92vw, 46vw'
                : '(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 30vw'
            }
            priority={priority}
            placeholder="blur"
            blurDataURL={cover.blurDataURL}
            // Phone captures start with the OS status bar; nudging the crop
            // down a little keeps the battery icon out of the card.
            style={{ objectPosition: isPhoneCover ? '50% 5%' : '50% 0%' }}
            className="object-cover transition-transform duration-[900ms] ease-[var(--ease-brand)] group-hover:scale-[1.045]"
          />
        </div>

        <div className="relative flex flex-col gap-3 p-5 md:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="rounded-[var(--radius-pill)] px-2.5 py-1 text-[0.6875rem] font-medium"
              style={{
                backgroundColor: `${project.palette.accent}24`,
                color: 'var(--fg)',
              }}
            >
              {tp(project.platform)}
            </span>
            <span className="text-caption text-fg-subtle">
              {project.industry[locale]}
            </span>
            {project.tier === 1 ? (
              <span className="ms-auto text-caption text-fg-subtle">
                {t('caseStudy')}
              </span>
            ) : null}
          </div>

          <h3
            className={cn(
              'text-balance',
              isFeature ? 'text-h3' : 'text-[1.1875rem] leading-snug font-600',
            )}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}
          >
            {project.title[locale]}
          </h3>

          <p className="line-clamp-2 text-[0.9375rem] text-fg-muted">
            {project.tagline[locale]}
          </p>

          <span
            aria-hidden
            className="mt-1 inline-flex items-center gap-2 text-[0.875rem] text-fg-subtle transition-colors group-hover:text-fg"
          >
            {t('viewProject')}
            <svg
              viewBox="0 0 16 16"
              className="icon-directional size-3.5 transition-transform duration-500 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 8h12M9 3l5 5-5 5" />
            </svg>
          </span>
        </div>

        <span className="sr-only">{index + 1}</span>
      </article>
    </Link>
  )
}
