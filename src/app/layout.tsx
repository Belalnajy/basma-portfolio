import type { ReactNode } from 'react'
import './globals.css'

// The real <html>/<body> live in src/app/[locale]/layout.tsx so that `lang`
// and `dir` can be derived from the active locale.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children
}
