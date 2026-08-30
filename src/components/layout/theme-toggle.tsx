'use client'

import { useTheme } from 'next-themes'
import { useTranslations } from 'next-intl'

/**
 * Theme toggle with no mounted flag.
 *
 * Which icon shows is decided by CSS from the `dark` class next-themes writes
 * on <html>, and the click reads that class directly — so the button renders
 * identically on the server and the client, with nothing to hydrate around.
 */
export function ThemeToggle() {
  const { setTheme } = useTheme()
  const t = useTranslations('nav')

  return (
    <button
      type="button"
      onClick={() =>
        setTheme(
          document.documentElement.classList.contains('dark')
            ? 'light'
            : 'dark',
        )
      }
      aria-label={t('toggleTheme')}
      className="grid size-9 place-items-center rounded-full border border-line text-fg transition-colors hover:bg-bg-subtle"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        aria-hidden
      >
        {/* Moon in light mode, sun in dark mode. */}
        <path
          className="dark:hidden"
          d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"
        />
        <g className="hidden dark:block">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
        </g>
      </svg>
    </button>
  )
}
