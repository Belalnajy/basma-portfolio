'use client'

import { useMemo } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useTranslations } from 'next-intl'
import { useRouter, usePathname } from '@/i18n/navigation'
import { useSearchParams } from 'next/navigation'
import {
  filterByPlatform,
  isPlatformFilter,
  platformCounts,
  platforms,
  type PlatformFilter,
} from '@/content'
import type { Project } from '@/content/schema'
import type { Locale } from '@/i18n/routing'
import { cn } from '@/lib/utils'
import { EASE_ARRAY } from '@/components/motion/use-gsap'
import { usePrefersReducedMotion } from '@/components/motion/reduced-motion'
import { ProjectCard } from '@/components/ui/project-card'

/**
 * Filterable project grid. The active filter lives in the URL so a filtered
 * view is shareable and survives a refresh or a language switch.
 */
export function WorkGrid({
  projects,
  locale,
}: {
  projects: Project[]
  locale: Locale
}) {
  const t = useTranslations('work')
  const tp = useTranslations('platform')
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const reduced = usePrefersReducedMotion()

  const raw = searchParams.get('platform') ?? 'all'
  const active: PlatformFilter = isPlatformFilter(raw) ? raw : 'all'

  const counts = useMemo(() => platformCounts(projects), [projects])
  const visible = useMemo(
    () => filterByPlatform(projects, active),
    [projects, active],
  )

  const setFilter = (next: PlatformFilter) => {
    const query = next === 'all' ? '' : `?platform=${next}`
    router.replace(`${pathname}${query}`, { scroll: false })
  }

  return (
    <>
      <div
        role="group"
        aria-label={t('filterLabel')}
        className="mb-10 flex flex-wrap gap-2"
      >
        {platforms.map((option) => {
          const count = counts[option]
          const isActive = option === active
          return (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              disabled={count === 0}
              aria-pressed={isActive}
              data-cursor="hover"
              className={cn(
                'relative rounded-[var(--radius-pill)] border px-4 py-2 text-[0.9375rem] transition-colors',
                'disabled:cursor-not-allowed disabled:opacity-40',
                isActive
                  ? 'border-transparent text-bg'
                  : 'border-line text-fg-muted hover:text-fg',
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 -z-10 rounded-[var(--radius-pill)] bg-fg"
                  transition={{ duration: 0.34, ease: EASE_ARRAY }}
                />
              ) : null}
              {tp(option)}
              <span className="ms-2 text-[0.75rem] opacity-60">{count}</span>
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {t('count', { count: visible.length })}
      </p>

      {visible.length === 0 ? (
        <p className="py-16 text-center text-fg-muted">{t('empty')}</p>
      ) : (
        <motion.div
          layout={!reduced}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <motion.div
                key={project.slug}
                layout={!reduced}
                initial={reduced ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.34, ease: EASE_ARRAY }}
              >
                <ProjectCard
                  project={project}
                  locale={locale}
                  index={index}
                  priority={index < 3}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  )
}
