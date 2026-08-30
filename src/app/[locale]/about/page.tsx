import type { Metadata } from 'next'
import Image from 'next/image'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import site from '@/content/site'
import type { Locale } from '@/i18n/routing'
import { absoluteUrl, buildAlternates, siteUrl } from '@/lib/metadata'
import { pad } from '@/lib/utils'
import { Eyebrow, Section } from '@/components/ui/section'
import { Reveal } from '@/components/motion/reveal'
import { RevealText } from '@/components/motion/reveal-text'
import { Magnetic } from '@/components/motion/magnetic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'about' })
  const typedLocale = locale as Locale
  const description = site.bio.short[typedLocale]

  return {
    title: t('eyebrow'),
    description,
    alternates: buildAlternates('/about', locale),
    openGraph: { title: t('title'), description },
  }
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const typedLocale = locale as Locale
  const t = await getTranslations('about')

  // Structured data so search engines connect the name, role and profiles.
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    alternateName: site.displayName.ar,
    jobTitle: site.role[typedLocale],
    email: `mailto:${site.email}`,
    url: absoluteUrl('/about', locale),
    image: `${siteUrl}/og.png`,
    sameAs: site.socials.map((s) => s.url),
    knowsLanguage: ['ar', 'en'],
    hasCredential: site.certifications.map((cert) => ({
      '@type': 'EducationalOccupationalCredential',
      name: cert.title.en,
      credentialCategory: 'certificate',
      recognizedBy: { '@type': 'Organization', name: cert.issuer.en },
      ...(cert.verifyUrl ? { url: cert.verifyUrl } : {}),
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        // Content is static and locally authored — no user input reaches this.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <div className="container-page py-16 md:py-24">
        <Eyebrow>{t('eyebrow')}</Eyebrow>
        <RevealText as="h1" className="text-h1" immediate>
          {site.displayName[typedLocale]}
        </RevealText>
        <Reveal from="bottom" distance={18} delay={0.15}>
          <p className="mt-6 max-w-[52ch] text-body-lg text-fg-muted">
            {site.role[typedLocale]} · {site.location[typedLocale]}
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-12 md:gap-16">
          {/* Portrait placeholder — a monogram until the designer supplies a
              photo, so the layout is final and only the asset swaps in. */}
          <div className="md:col-span-4">
            <Reveal from="bottom" distance={24}>
              <div className="surface-card grid aspect-[4/5] place-items-center overflow-hidden">
                <span
                  aria-hidden
                  className="text-display text-fg-subtle opacity-70"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  BW
                </span>
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col gap-6 md:col-span-7 md:col-start-6">
            {site.bio.long.map((paragraph, index) => (
              <Reveal key={index} from="bottom" distance={20} delay={index * 0.06}>
                <p className="text-body-lg text-fg-muted">
                  {paragraph[typedLocale]}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Approach --------------------------------------------------------- */}
      <Section className="border-t border-line">
        <div className="container-page">
          <Eyebrow>{t('approachEyebrow')}</Eyebrow>
          <RevealText as="h2" className="text-h2 max-w-[16ch]">
            {t('approachTitle')}
          </RevealText>

          <ol className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2">
            {site.approach.map((step, index) => (
              <li key={step.title.en} className="bg-bg p-6 md:p-8">
                <Reveal from="bottom" distance={20} delay={index * 0.05}>
                  <span className="text-h3 tabular-nums text-accent">
                    {pad(index + 1)}
                  </span>
                  <h3 className="text-h3 mt-4">{step.title[typedLocale]}</h3>
                  <p className="mt-3 text-fg-muted">{step.body[typedLocale]}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Certifications --------------------------------------------------- */}
      <Section className="border-t border-line">
        <div className="container-page">
          <Eyebrow>{t('certificationsEyebrow')}</Eyebrow>
          <RevealText as="h2" className="text-h2">
            {t('certificationsTitle')}
          </RevealText>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {site.certifications.map((cert, index) => (
              <Reveal key={cert.id} from="bottom" distance={24} delay={index * 0.06}>
                <article className="surface-card flex h-full flex-col overflow-hidden">
                  {cert.asset ? (
                    <div className="relative aspect-[4/3] overflow-hidden bg-bg-elevated">
                      <Image
                        src={cert.asset}
                        alt={`${cert.title[typedLocale]} — ${cert.issuer[typedLocale]}`}
                        fill
                        sizes="(max-width: 768px) 92vw, 46vw"
                        className="object-contain p-4"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col gap-2 p-6">
                    <span className="label-eyebrow">
                      {cert.issuer[typedLocale]}
                    </span>
                    <h3 className="text-[1.125rem] leading-snug font-medium">
                      {cert.title[typedLocale]}
                    </h3>
                    <p className="text-caption text-fg-subtle">
                      {cert.issuedOn[typedLocale]}
                    </p>
                    <div className="mt-auto pt-4">
                      {cert.verifyUrl ? (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="hover"
                          className="inline-flex items-center gap-2 border-b border-line-strong pb-0.5 text-[0.9375rem] transition-colors hover:border-accent hover:text-accent"
                        >
                          {t('verify')}
                        </a>
                      ) : cert.asset ? (
                        <a
                          href={cert.asset}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="hover"
                          className="inline-flex items-center gap-2 border-b border-line-strong pb-0.5 text-[0.9375rem] transition-colors hover:border-accent hover:text-accent"
                        >
                          {t('viewCertificate')}
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Experience -------------------------------------------------------- */}
      <Section className="border-t border-line">
        <div className="container-page">
          <Eyebrow>{t('experienceEyebrow')}</Eyebrow>
          <RevealText as="h2" className="text-h2">
            {t('experienceTitle')}
          </RevealText>

          <ol className="mt-12">
            {site.experience.map((job) => (
              <li key={job.id} className="border-t border-line">
                <Reveal from="bottom" distance={20}>
                  <div className="grid gap-3 py-8 md:grid-cols-12 md:gap-8 md:py-10">
                    <div className="md:col-span-3">
                      <p className="text-[0.9375rem] text-fg-subtle tabular-nums">
                        {job.period[typedLocale]}
                      </p>
                      <p className="text-caption text-fg-subtle">
                        {job.location[typedLocale]}
                      </p>
                    </div>
                    <div className="md:col-span-4">
                      <h3 className="text-h3">{job.role[typedLocale]}</h3>
                      <p className="mt-1 text-[0.9375rem] text-accent">
                        {job.organisation[typedLocale]}
                      </p>
                    </div>
                    <ul className="flex flex-col gap-2 md:col-span-5">
                      {job.points.map((point) => (
                        <li
                          key={point.en}
                          className="text-fg-muted"
                        >
                          {point[typedLocale]}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Skills ------------------------------------------------------------ */}
      <Section className="border-t border-line">
        <div className="container-page">
          <Eyebrow>{t('skillsEyebrow')}</Eyebrow>
          <RevealText as="h2" className="text-h2">
            {t('skillsTitle')}
          </RevealText>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {site.skillGroups.map((group, index) => (
              <Reveal key={group.title.en} from="bottom" distance={20} delay={index * 0.06}>
                <h3 className="label-eyebrow mb-4">{group.title[typedLocale]}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item.en}
                      className="rounded-[var(--radius-pill)] border border-line px-3.5 py-1.5 text-[0.875rem] text-fg-muted"
                    >
                      {item[typedLocale]}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Education + languages --------------------------------------------- */}
      <Section className="border-t border-line">
        <div className="container-page grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <Eyebrow>{t('educationEyebrow')}</Eyebrow>
            <RevealText as="h2" className="text-h2">
              {t('educationTitle')}
            </RevealText>
            <ul className="mt-10 flex flex-col gap-6">
              {site.education.map((item) => (
                <li key={item.degree.en}>
                  <Reveal from="bottom" distance={18}>
                    <p className="text-[0.9375rem] text-fg-subtle tabular-nums">
                      {item.period[typedLocale]}
                    </p>
                    <h3 className="mt-1 text-h3 text-balance">
                      {item.degree[typedLocale]}
                    </h3>
                    <p className="mt-1 text-accent">
                      {item.institution[typedLocale]}
                    </p>
                    {item.detail ? (
                      <p className="mt-1 text-fg-muted">
                        {item.detail[typedLocale]}
                      </p>
                    ) : null}
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <Eyebrow>{t('languagesEyebrow')}</Eyebrow>
            <dl className="mt-8 flex flex-col gap-4">
              {site.languages.map((language) => (
                <Reveal
                  key={language.name.en}
                  from="bottom"
                  distance={14}
                  className="flex items-baseline justify-between gap-4 border-b border-line pb-3"
                >
                  <dt className="text-[1.0625rem]">
                    {language.name[typedLocale]}
                  </dt>
                  <dd className="text-[0.9375rem] text-fg-muted">
                    {language.level[typedLocale]}
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      {/* CTA --------------------------------------------------------------- */}
      <Section className="border-t border-line">
        <div className="container-page text-center">
          <RevealText as="h2" className="text-h1 mx-auto max-w-[18ch]">
            {t('ctaTitle')}
          </RevealText>
          <Reveal from="bottom" distance={16} delay={0.08}>
            <Magnetic className="mt-10">
              <Link
                href="/contact"
                data-cursor="hover"
                className="inline-flex items-center gap-3 rounded-[var(--radius-pill)] bg-fg px-8 py-4 text-[1.0625rem] text-bg transition-opacity hover:opacity-90"
              >
                {t('ctaAction')}
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
