import { readFile } from 'node:fs/promises'
import path from 'node:path'
import type { Locale } from '@/i18n/routing'

export const OG_SIZE = { width: 1200, height: 630 }

/**
 * Satori cannot shape Arabic with its bundled font, and several Arabic faces
 * trip its OpenType parser (`lookupType: 5 substFormat: 3`). IBM Plex Sans
 * Arabic parses cleanly, covers Arabic and Latin, and matches the site body
 * face — so one family serves both locales. Vendored rather than fetched so
 * builds stay deterministic and offline-safe.
 */
const FONT_DIR = path.join(process.cwd(), 'src', 'lib', 'og')

let cached: Array<{ name: string; data: Buffer; weight: 400 | 600 }> | null =
  null

export async function loadOgFonts() {
  if (cached) return cached
  const [regular, semibold] = await Promise.all([
    readFile(path.join(FONT_DIR, 'plex-arabic-400.ttf')),
    readFile(path.join(FONT_DIR, 'plex-arabic-600.ttf')),
  ])
  cached = [
    { name: 'Plex', data: regular, weight: 400 as const },
    { name: 'Plex', data: semibold, weight: 600 as const },
  ]
  return cached
}

/**
 * Satori lays every text run left to right — it performs no bidi reordering,
 * so an Arabic sentence comes out with its words in reverse.
 *
 * Rendering each word as its own flex item inside a `row-reverse` container
 * restores the correct order *and* keeps native line wrapping: lines fill
 * from the right and break in the right place.
 *
 * Each token carries a trailing non-breaking space rather than a flex `gap`.
 * Satori's own inter-node advance is inconsistent — it all but disappears
 * around single-character tokens, gluing an em dash or a middot to the word
 * beside it. A real space glyph measures the same everywhere.
 */
export function BidiText({
  text,
  locale,
  style,
}: {
  text: string
  locale: Locale
  style?: React.CSSProperties
}) {
  if (locale !== 'ar') {
    return <div style={{ display: 'flex', ...style }}>{text}</div>
  }

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        flexDirection: 'row-reverse',
        justifyContent: 'flex-start',
        columnGap: 0,
        ...style,
      }}
    >
      {(() => {
        const words = text.split(/\s+/).filter(Boolean)
        return words.map((word, index) => (
          <div key={`${word}-${index}`} style={{ display: 'flex' }}>
            {index === words.length - 1 ? word : `${word}\u00A0`}
          </div>
        ))
      })()}
    </div>
  )
}
