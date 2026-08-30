'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { useTranslations } from 'next-intl'
import { images, type ImageKey } from '@/content/generated/images'
import { EASE_ARRAY } from '@/components/motion/use-gsap'

type LightboxState = { image: ImageKey; alt: string } | null

const LightboxContext = createContext<{
  open: (image: ImageKey, alt: string) => void
} | null>(null)

export function useLightbox() {
  return useContext(LightboxContext)
}

/**
 * Full-screen viewer for a single screen capture.
 *
 * Scroll-driven previews are good at showing that a page exists, but they move
 * at the reader's scroll speed rather than their reading speed. This gives back
 * control: open a screen and pan through it at full width, at your own pace.
 */
export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LightboxState>(null)
  const t = useTranslations('project')

  const open = useCallback((image: ImageKey, alt: string) => {
    setState({ image, alt })
  }, [])

  const close = useCallback(() => setState(null), [])

  useEffect(() => {
    if (!state) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [state, close])

  const asset = state ? images[state.image] : null

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {state && asset ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_ARRAY }}
            className="fixed inset-0 z-[150] bg-bg/95 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={state.alt}
          >
            <button
              type="button"
              onClick={close}
              aria-label={t('closeViewer')}
              className="fixed end-4 top-4 z-10 grid size-11 place-items-center rounded-full border border-line bg-bg-elevated text-fg transition-colors hover:bg-bg-subtle"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            {/* Click-through backdrop: the scroll container itself closes on a
                click that misses the image. */}
            <div
              className="h-dvh overflow-y-auto overscroll-contain p-4 md:p-10"
              onClick={close}
            >
              <div
                className="mx-auto w-full max-w-5xl"
                onClick={(event) => event.stopPropagation()}
              >
                <Image
                  src={asset.src}
                  alt={state.alt}
                  width={asset.width}
                  height={asset.height}
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  quality={92}
                  className="h-auto w-full rounded-lg"
                />
                <p className="py-6 text-center text-caption text-fg-subtle">
                  {state.alt}
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </LightboxContext.Provider>
  )
}
