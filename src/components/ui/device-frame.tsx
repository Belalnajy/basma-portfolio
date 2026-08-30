'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { useTranslations } from 'next-intl'
import { images, type ImageKey } from '@/content/generated/images'
import { cn } from '@/lib/utils'
import { gsap, useGsap } from '@/components/motion/use-gsap'
import { usePrefersReducedMotion } from '@/components/motion/reduced-motion'
import { useLightbox } from './lightbox'

/**
 * How far past its captured width an image may be displayed.
 *
 * Live captures come off a 2x viewport, so they can be shown at full width and
 * stay crisp. The remaining chat-supplied screenshots are as narrow as 230px —
 * this stops one being stretched across a 1200px frame.
 */
const MAX_UPSCALE = 2.4

/**
 * Ceiling on how far a full-page capture travels inside its window, in
 * multiples of the window height.
 *
 * A 20,000px page mapped onto one section of scroll flies past far too fast to
 * read. Capping the travel keeps the motion legible, and the viewer (click to
 * open) is where the rest of the page is actually read.
 */
const MAX_TRAVEL_SCREENS = 2.2

type DeviceFrameProps = {
  image: ImageKey
  alt: string
  className?: string
  /** Aspect ratio of the window that `-long` captures travel through. */
  viewportRatio?: number
  priority?: boolean
  sizes?: string
  /** Disable the scroll-through travel (used for hero and card contexts). */
  still?: boolean
  /** Disable click-to-open. */
  noZoom?: boolean
}

export function DeviceFrame({
  image,
  alt,
  className,
  viewportRatio,
  priority = false,
  sizes = '(max-width: 768px) 92vw, (max-width: 1280px) 60vw, 720px',
  still = false,
  noZoom = false,
}: DeviceFrameProps) {
  const asset = images[image]
  const isPhone = asset.frame === 'mobile' || asset.frame === 'mobile-long'
  const isLong = asset.frame.endsWith('-long')
  const reduced = usePrefersReducedMotion()
  const lightbox = useLightbox()
  const innerRef = useRef<HTMLDivElement>(null)
  const t = useTranslations('project')

  // Phones keep their real screen ratio. Long web captures get a taller window
  // than a browser viewport so more of the page is legible at rest.
  const ratio = viewportRatio ?? (isPhone ? 9 / 19.5 : isLong ? 1 : 16 / 10)
  const maxWidth = Math.round(asset.sourceWidth * MAX_UPSCALE)
  const canZoom = Boolean(lightbox) && !noZoom

  const scrollRef = useGsap(
    ({ self }) => {
      const track = innerRef.current
      if (!track || !isLong || still || reduced) return

      const windowHeight = self.clientHeight
      const overflow = track.scrollHeight - windowHeight
      if (overflow <= 0) return

      const travel = Math.min(overflow, windowHeight * MAX_TRAVEL_SCREENS)

      gsap.fromTo(
        track,
        { y: 0 },
        {
          y: -travel,
          ease: 'none',
          scrollTrigger: {
            trigger: self,
            // The full time the frame is on screen, so the travel is spread
            // over the longest possible scroll distance.
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
            invalidateOnRefresh: true,
          },
        },
      )
    },
    [isLong, still, reduced],
  )

  const picture = (
    <Image
      src={asset.src}
      alt={alt}
      width={asset.width}
      height={asset.height}
      sizes={sizes}
      priority={priority}
      quality={88}
      placeholder="blur"
      blurDataURL={asset.blurDataURL}
      className="h-auto w-full"
    />
  )

  const screen = isLong ? (
    <div
      ref={scrollRef}
      className="relative w-full overflow-hidden bg-bg-subtle"
      style={{ aspectRatio: String(ratio) }}
    >
      <div
        ref={innerRef}
        className="absolute inset-x-0 top-0 will-change-transform"
      >
        {picture}
      </div>
    </div>
  ) : (
    picture
  )

  const zoomButton = canZoom ? (
    <button
      type="button"
      onClick={() => lightbox?.open(image, alt)}
      data-cursor="view"
      data-cursor-label={t('expand')}
      aria-label={`${t('expand')}: ${alt}`}
      className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-none"
    >
      <span className="absolute end-3 bottom-3 flex items-center gap-1.5 rounded-[var(--radius-pill)] bg-bg/85 px-3 py-1.5 text-[0.75rem] text-fg opacity-0 backdrop-blur transition-opacity duration-300 group-hover/frame:opacity-100 group-focus-within/frame:opacity-100">
        <svg
          viewBox="0 0 24 24"
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5M11 8v6M8 11h6" />
        </svg>
        {t('expand')}
      </span>
    </button>
  ) : null

  if (isPhone) {
    return (
      <div
        className={cn('group/frame relative mx-auto w-full', className)}
        style={{ maxWidth: Math.min(maxWidth, 340) }}
      >
        <div className="relative rounded-[2.25rem] border border-line-strong bg-bg-elevated p-[0.4rem] shadow-[0_24px_60px_-24px_rgb(0_0_0/0.45)]">
          <div className="relative overflow-hidden rounded-[1.9rem] bg-bg">
            <div
              aria-hidden
              className="absolute start-1/2 top-2 z-20 h-[1.15rem] w-[4.5rem] -translate-x-1/2 rounded-full bg-black/85"
            />
            {screen}
            {zoomButton}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn('group/frame relative mx-auto w-full', className)}
      style={{ maxWidth }}
    >
      <div className="relative overflow-hidden rounded-[1rem] border border-line bg-bg-elevated shadow-[0_24px_60px_-28px_rgb(0_0_0/0.4)]">
        <div
          aria-hidden
          className="flex h-8 items-center gap-1.5 border-b border-line px-3"
        >
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="mx-auto h-3.5 w-1/3 rounded-full bg-line" />
        </div>
        <div className="relative">
          {screen}
          {zoomButton}
        </div>
      </div>
    </div>
  )
}
