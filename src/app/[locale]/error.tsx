'use client'

import { useEffect } from 'react'
import { useTranslations } from 'next-intl'

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const t = useTranslations('error')

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="container-page grid min-h-[70vh] place-items-center py-24 text-center">
      <div>
        <h1 className="text-h1">{t('title')}</h1>
        <p className="mx-auto mt-5 max-w-[38ch] text-fg-muted">{t('lead')}</p>
        <button
          type="button"
          onClick={reset}
          className="mt-10 rounded-[var(--radius-pill)] bg-fg px-7 py-3.5 text-bg transition-opacity hover:opacity-90"
        >
          {t('action')}
        </button>
      </div>
    </div>
  )
}
