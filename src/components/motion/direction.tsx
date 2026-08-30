'use client'

import { useLocale } from 'next-intl'
import { getDirection, isLocale, type Locale } from '@/i18n/routing'

/**
 * Direction-aware helpers. Any horizontal motion must be multiplied by `sign`
 * so animations mirror correctly in Arabic instead of sliding the wrong way.
 */
export function useDirection() {
  const raw = useLocale()
  const locale: Locale = isLocale(raw) ? raw : 'en'
  const dir = getDirection(locale)
  const isRtl = dir === 'rtl'

  return {
    locale,
    dir,
    isRtl,
    /** Multiply any x-offset by this. */
    sign: isRtl ? -1 : 1,
    /** Mirrors an x-offset for the active direction. */
    x: (value: number) => (isRtl ? -value : value),
  }
}
