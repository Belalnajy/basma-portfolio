import { Alexandria, IBM_Plex_Sans_Arabic } from 'next/font/google'

/** Display face — geometric, covers Arabic + Latin. */
export const fontDisplay = Alexandria({
  subsets: ['latin', 'arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-alexandria',
  display: 'swap',
  preload: true,
})

/** Body face — highly legible in both scripts. */
export const fontSans = IBM_Plex_Sans_Arabic({
  subsets: ['latin', 'arabic'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-plex-arabic',
  display: 'swap',
  preload: true,
})
