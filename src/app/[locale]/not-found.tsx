import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

export default function NotFound() {
  const t = useTranslations('notFound')

  return (
    <div className="container-page grid min-h-[70vh] place-items-center py-24 text-center">
      <div>
        <p className="label-eyebrow">404</p>
        <h1 className="text-h1 mt-4">{t('title')}</h1>
        <p className="mx-auto mt-5 max-w-[38ch] text-fg-muted">{t('lead')}</p>
        <Link
          href="/"
          className="mt-10 inline-block rounded-[var(--radius-pill)] bg-fg px-7 py-3.5 text-bg transition-opacity hover:opacity-90"
        >
          {t('action')}
        </Link>
      </div>
    </div>
  )
}
