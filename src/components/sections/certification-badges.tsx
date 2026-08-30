import { getTranslations } from 'next-intl/server'
import site from '@/content/site'
import type { Locale } from '@/i18n/routing'
import { cn } from '@/lib/utils'

/** Compact certification row used on the home page's about teaser. */
export async function CertificationBadges({
  locale,
  className,
}: {
  locale: Locale
  className?: string
}) {
  const t = await getTranslations('about')

  return (
    <ul className={cn('grid gap-4 sm:grid-cols-2', className)}>
      {site.certifications.map((cert) => (
        <li
          key={cert.id}
          className="surface-card flex flex-col gap-1.5 p-5"
        >
          <span className="label-eyebrow">{cert.issuer[locale]}</span>
          <span className="text-[0.9375rem] leading-snug font-medium">
            {cert.title[locale]}
          </span>
          <span className="text-caption text-fg-subtle">
            {cert.issuedOn[locale]}
          </span>
          {cert.verifyUrl ? (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 w-fit text-caption text-accent underline underline-offset-4"
            >
              {t('verify')}
            </a>
          ) : null}
        </li>
      ))}
    </ul>
  )
}
