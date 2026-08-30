'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useTranslations } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { cn } from '@/lib/utils'
import { EASE_ARRAY } from '@/components/motion/use-gsap'
import { usePrefersReducedMotion } from '@/components/motion/reduced-motion'
import { Wordmark } from '@/components/ui/wordmark'
import { LanguageSwitch } from './language-switch'
import { ThemeToggle } from './theme-toggle'

const links = [
  { href: '/work', key: 'work' },
  { href: '/about', key: 'about' },
  { href: '/contact', key: 'contact' },
] as const

export function Header() {
  const t = useTranslations('nav')
  const pathname = usePathname()
  const reduced = usePrefersReducedMotion()

  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  // The menu is open only while the route it was opened on is still current,
  // so navigation closes it as a consequence rather than via an effect.
  const [openedOn, setOpenedOn] = useState<string | null>(null)
  const open = openedOn === pathname
  const setOpen = useCallback(
    (next: boolean) => setOpenedOn(next ? pathname : null),
    [pathname],
  )
  const lastY = useRef(0)

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      // Ignore jitter and never hide the header near the top of the page.
      if (Math.abs(y - lastY.current) > 8) {
        setHidden(y > lastY.current && y > 160)
        lastY.current = y
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock the page and allow Escape while the overlay is open.
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open, setOpen])

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-transform duration-500',
          hidden && !open ? '-translate-y-full' : 'translate-y-0',
        )}
        style={{ transitionTimingFunction: 'var(--ease-out)' }}
      >
        <div
          className={cn(
            'transition-colors duration-300',
            scrolled && !open
              ? 'border-b border-line bg-bg/80 backdrop-blur-xl'
              : 'border-b border-transparent',
          )}
        >
          <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-4">
            <Link
              href="/"
              className="shrink-0 transition-opacity hover:opacity-70"
              data-cursor="hover"
            >
              <Wordmark />
              <span className="sr-only">{t('home')}</span>
            </Link>

            <nav
              aria-label={t('menu')}
              className="hidden items-center gap-1 md:flex"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  data-cursor="hover"
                  className={cn(
                    'relative rounded-full px-4 py-2 text-[0.9375rem] transition-colors',
                    isActive(link.href)
                      ? 'text-fg'
                      : 'text-fg-muted hover:text-fg',
                  )}
                >
                  {t(link.key)}
                  {isActive(link.href) ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-bg-subtle"
                      transition={{ duration: 0.3, ease: EASE_ARRAY }}
                    />
                  ) : null}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <LanguageSwitch />
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? t('closeMenu') : t('openMenu')}
                className="grid size-9 place-items-center rounded-full border border-line md:hidden"
              >
                <span className="relative block h-3 w-4">
                  <span
                    className={cn(
                      'absolute inset-x-0 top-0 h-px bg-fg transition-transform duration-300',
                      open && 'top-1/2 rotate-45',
                    )}
                  />
                  <span
                    className={cn(
                      'absolute inset-x-0 bottom-0 h-px bg-fg transition-transform duration-300',
                      open && 'bottom-1/2 -rotate-45',
                    )}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={reduced ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
            exit={reduced ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: EASE_ARRAY }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-bg md:hidden"
          >
            <nav
              aria-label={t('menu')}
              className="container-page flex flex-col gap-2"
            >
              {links.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reduced ? 0 : 0.14 + index * 0.07,
                    duration: 0.5,
                    ease: EASE_ARRAY,
                  }}
                >
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={cn(
                      'block py-3 text-h1',
                      isActive(link.href) ? 'text-accent' : 'text-fg',
                    )}
                  >
                    {t(link.key)}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
