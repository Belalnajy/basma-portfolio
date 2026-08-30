import Link from 'next/link'
import { fontDisplay, fontSans } from '@/lib/fonts'

/**
 * Catches requests that never reached a locale segment (a bad top-level path).
 * Localised 404s live at src/app/[locale]/not-found.tsx.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontSans.variable}`}>
      <body className="grid min-h-dvh place-items-center bg-bg text-fg">
        <div className="container-page text-center">
          <p className="label-eyebrow">404</p>
          <h1 className="text-h1 mt-3">Page not found</h1>
          <Link
            href="/en"
            className="mt-8 inline-block rounded-full bg-fg px-6 py-3 text-bg"
          >
            Back to home
          </Link>
        </div>
      </body>
    </html>
  )
}
