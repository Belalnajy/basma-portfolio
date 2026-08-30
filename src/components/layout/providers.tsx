'use client'

import { ThemeProvider } from 'next-themes'
import { Cursor } from '@/components/motion/cursor'
import { Preloader } from '@/components/motion/preloader'
import { SmoothScrollProvider } from '@/components/motion/smooth-scroll'
import { LightboxProvider } from '@/components/ui/lightbox'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <SmoothScrollProvider>
        <Preloader />
        <Cursor />
        <LightboxProvider>{children}</LightboxProvider>
      </SmoothScrollProvider>
    </ThemeProvider>
  )
}
