import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import site from '@/content/site'
import type { Locale } from '@/i18n/routing'
import { buildAlternates } from '@/lib/metadata'
import { Eyebrow } from '@/components/ui/section'
import { Reveal } from '@/components/motion/reveal'
import { RevealText } from '@/components/motion/reveal-text'
import { ContactForm } from '@/components/sections/contact-form'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'contact' })
  return {
    title: t('eyebrow'),
    description: t('lead'),
    alternates: buildAlternates('/contact', locale),
    openGraph: { title: t('title'), description: t('lead') },
  }
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const typedLocale = locale as Locale
  const t = await getTranslations('contact')

  return (
    <div className="container-page py-16 md:py-24">
      <div className="grid gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5">
          <Eyebrow>{t('eyebrow')}</Eyebrow>
          <RevealText as="h1" className="text-h1" immediate>
            {t('title')}
          </RevealText>
          <Reveal from="bottom" distance={18} delay={0.15}>
            <p className="mt-6 max-w-[42ch] text-body-lg text-fg-muted">
              {t('lead')}
            </p>
          </Reveal>

          <dl className="mt-12 flex flex-col gap-8">
            <div>
              <dt className="label-eyebrow mb-2">{t('email')}</dt>
              <dd>
                <a
                  href={`mailto:${site.email}`}
                  dir="ltr"
                  data-cursor="hover"
                  className="inline-block text-body-lg underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {site.email}
                </a>
              </dd>
            </div>

            <div>
              <dt className="label-eyebrow mb-2">{t('location')}</dt>
              <dd className="text-body-lg">{site.location[typedLocale]}</dd>
            </div>

            <div>
              <dt className="label-eyebrow mb-2">{t('elsewhere')}</dt>
              <dd className="flex flex-wrap gap-3">
                {site.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="rounded-[var(--radius-pill)] border border-line px-4 py-2 text-[0.9375rem] transition-colors hover:border-accent hover:text-accent"
                  >
                    {social.label}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <Reveal from="bottom" distance={24} delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </div>
  )
}
