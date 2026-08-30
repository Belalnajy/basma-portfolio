import { ImageResponse } from 'next/og'
import { getProject, projects } from '@/content'
import { routing, type Locale } from '@/i18n/routing'
import { BidiText, loadOgFonts, OG_SIZE } from '@/lib/og'

export const size = OG_SIZE
export const contentType = 'image/png'
export const alt = 'Project preview'

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  )
}

/**
 * Per-project share card, rendered in the project's own palette so a link
 * preview carries the work's colour rather than a generic template.
 */
export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const project = getProject(slug)
  const typedLocale = locale as Locale
  const fonts = await loadOgFonts()

  if (!project) {
    return new ImageResponse(
      <div style={{ display: 'flex', width: '100%', height: '100%', background: '#0B0B0C' }} />,
      { ...size, fonts },
    )
  }

  const isRtl = typedLocale === 'ar'

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 68,
          background: project.palette.bg,
          color: project.palette.fg,
          fontFamily: 'Plex',
          alignItems: isRtl ? 'flex-end' : 'flex-start',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            width: '100%',
            alignItems: isRtl ? 'flex-end' : 'flex-start',
          }}
        >
          <BidiText
            text={project.industry[typedLocale]}
            locale={typedLocale}
            style={{
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: isRtl ? 0 : 3,
              textTransform: isRtl ? 'none' : 'uppercase',
              color: project.palette.accent,
            }}
          />
          <BidiText
            text={project.title[typedLocale]}
            locale={typedLocale}
            style={{
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.16,
              maxWidth: 960,
            }}
          />
        </div>

        <BidiText
          text={project.tagline[typedLocale]}
          locale={typedLocale}
          style={{
            fontSize: 28,
            fontWeight: 400,
            opacity: 0.74,
            maxWidth: 940,
            lineHeight: 1.45,
          }}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: isRtl ? 'row-reverse' : 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            fontSize: 24,
            fontWeight: 400,
            borderTop: `1px solid ${project.palette.fg}33`,
            paddingTop: 28,
          }}
        >
          <div style={{ display: 'flex' }}>Basma El-Wazzan</div>
          <BidiText
            text={project.market[typedLocale]}
            locale={typedLocale}
            style={{ color: project.palette.accent }}
          />
        </div>
      </div>
    ),
    { ...size, fonts },
  )
}
