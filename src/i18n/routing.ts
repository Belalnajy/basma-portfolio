import { defineRouting } from 'next-intl/routing'

export const locales = ['en', 'ar'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

/** Text direction per locale — the single source of truth for RTL. */
export const localeDirection: Record<Locale, 'ltr' | 'rtl'> = {
  en: 'ltr',
  ar: 'rtl',
}

export const localeNames: Record<Locale, string> = {
  en: 'English',
  ar: 'العربية',
}

/** Short label used inside the language switcher. */
export const localeShortNames: Record<Locale, string> = {
  en: 'EN',
  ar: 'ع',
}

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'always',
  localeCookie: {
    name: 'NEXT_LOCALE',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  },
  localeDetection: true,
  alternateLinks: false, // we emit hreflang ourselves via generateMetadata
})

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

export function getDirection(locale: Locale): 'ltr' | 'rtl' {
  return localeDirection[locale]
}
