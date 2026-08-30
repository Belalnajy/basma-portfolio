import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { getNextProject, getProject, projects } from '@/content'
import type { Locale } from '@/i18n/routing'
import { routing } from '@/i18n/routing'
import { buildAlternates } from '@/lib/metadata'
import { Eyebrow } from '@/components/ui/section'
import { Reveal } from '@/components/motion/reveal'
import { RevealText } from '@/components/motion/reveal-text'
import { ProjectHero } from '@/components/sections/project-hero'
import { ProjectProcess } from '@/components/sections/project-process'
import { ProjectGallery } from '@/components/sections/project-gallery'
import { NextProject } from '@/components/sections/next-project'

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const project = getProject(slug)
  if (!project) return {}

  const typedLocale = locale as Locale
  const title = project.title[typedLocale]
  const description = project.tagline[typedLocale]

  return {
    title,
    description,
    alternates: buildAlternates(`/work/${slug}`, locale),
    openGraph: {
      type: 'article',
      title,
      description,
      images: [
        {
          url: `/${locale}/work/${slug}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)

  const project = getProject(slug)
  if (!project) notFound()

  const typedLocale = locale as Locale
  const next = getNextProject(slug)
  const t = await getTranslations('project')

  return (
    <article>
      <ProjectHero project={project} locale={typedLocale} />

      {/* Overview + challenge ------------------------------------------- */}
      <section className="py-20 md:py-28">
        <div className="container-page grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Eyebrow>{t('overview')}</Eyebrow>
            <RevealText as="p" className="text-h3 text-balance">
              {project.overview[typedLocale]}
            </RevealText>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Eyebrow>{t('challenge')}</Eyebrow>
            <Reveal from="bottom" distance={20}>
              <p className="text-body-lg text-fg-muted">
                {project.challenge[typedLocale]}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ProjectProcess project={project} locale={typedLocale} />
      <ProjectGallery project={project} locale={typedLocale} />

      {/* Highlights ------------------------------------------------------ */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="container-page grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Eyebrow>{t('highlights')}</Eyebrow>
          </div>
          <ul className="md:col-span-8">
            {project.highlights.map((item) => (
              <li key={item.en} className="border-t border-line">
                <Reveal from="bottom" distance={16}>
                  <p className="flex gap-4 py-5 text-body-lg">
                    <span
                      aria-hidden
                      className="mt-[0.6em] size-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: project.palette.accent }}
                    />
                    {item[typedLocale]}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {project.outcome ? (
        <section className="border-t border-line py-20 md:py-28">
          <div className="container-page">
            <Eyebrow>{t('results')}</Eyebrow>
            <RevealText as="p" className="text-h2 max-w-[22ch]">
              {project.outcome[typedLocale]}
            </RevealText>
          </div>
        </section>
      ) : null}

      <NextProject project={next} locale={typedLocale} />
    </article>
  )
}
