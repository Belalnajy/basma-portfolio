'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { isLocale, localeShortNames, type Locale } from '@/i18n/routing'

/**
 * Switches locale while staying on the same page. A real anchor, so crawlers
 * follow it and the alternate version is discoverable.
 */
export function LanguageSwitch() {
  const current = useLocale()
  // Locale-free pathname, so the same route is preserved across the switch.
  const pathname = usePathname()
  const t = useTranslations('nav')

  const next: Locale = isLocale(current) && current === 'en' ? 'ar' : 'en'

  return (
    <Link
      href={pathname}
      locale={next}
      aria-label={t('switchLanguage')}
      className="grid h-9 min-w-9 place-items-center rounded-full border border-line px-3 text-[0.8125rem] font-medium text-fg transition-colors hover:bg-bg-subtle"
    >
      {localeShortNames[next]}
    </Link>
  )
}
