import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import site from '@/content/site'
import type { Locale } from '@/i18n/routing'
import { Wordmark } from '@/components/ui/wordmark'

const links = [
  { href: '/work', key: 'work' },
  { href: '/about', key: 'about' },
  { href: '/contact', key: 'contact' },
] as const

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations('nav')
  const tf = await getTranslations('footer')
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-10 py-12 md:flex-row md:items-start md:justify-between md:py-16">
        <div className="flex flex-col gap-3">
          <Wordmark />
          <p className="max-w-xs text-caption text-fg-muted">
            {site.role[locale]} · {site.location[locale]}
          </p>
          <a
            href={`mailto:${site.email}`}
            className="w-fit text-[0.9375rem] underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            {site.email}
          </a>
        </div>

        <div className="flex gap-12">
          <nav aria-label={t('menu')} className="flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.9375rem] text-fg-muted transition-colors hover:text-fg"
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>

          <ul className="flex flex-col gap-2">
            {site.socials.map((social) => (
              <li key={social.id}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.9375rem] text-fg-muted transition-colors hover:text-fg"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-page flex flex-col gap-2 border-t border-line py-6 text-caption text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.displayName[locale]}. {tf('rights')}
        </p>
        <p>{tf('builtWith')}</p>
      </div>
    </footer>
  )
}
