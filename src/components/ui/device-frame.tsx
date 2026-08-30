'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { images, type ImageKey } from '@/content/generated/images'
import { cn } from '@/lib/utils'
import { gsap, useGsap } from '@/components/motion/use-gsap'
import { usePrefersReducedMotion } from '@/components/motion/reduced-motion'

/**
 * How far past its native width a capture may be displayed. The source
 * screenshots are lossy and several are only ~230px wide, so blowing them up
 * to a full-bleed frame would show every artefact. Beyond this factor the
 * frame simply stops growing and centres instead.
 */
const MAX_UPSCALE = 2.6

type DeviceFrameProps = {
  image: ImageKey
  alt: string
  className?: string
  /** Height of the viewport window for `-long` captures. */
  viewportRatio?: number
  priority?: boolean
  sizes?: string
  /** Disable the scroll-through animation (used inside cards). */
  still?: boolean
}

/**
 * Presents a screenshot in a browser or phone chrome.
 *
 * Full-page captures (`browser-long` / `mobile-long`) are shown inside a fixed
 * viewport that the image travels through as the section scrolls, so a 1280px
 * tall page reads as a page rather than a thumbnail.
 */
export function DeviceFrame({
  image,
  alt,
  className,
  viewportRatio,
  priority = false,
  sizes = '(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 640px',
  still = false,
}: DeviceFrameProps) {
  const asset = images[image]
  const isPhone = asset.frame === 'mobile' || asset.frame === 'mobile-long'
  const isLong = asset.frame.endsWith('-long')
  const reduced = usePrefersReducedMotion()
  const innerRef = useRef<HTMLDivElement>(null)

  // Default window shape: phones keep a 19.5:9 screen, browsers a 16:10 one.
  const ratio = viewportRatio ?? (isPhone ? 9 / 19.5 : 16 / 10)
  const maxWidth = Math.round(asset.width * MAX_UPSCALE)

  const scrollRef = useGsap(
    ({ self }) => {
      const track = innerRef.current
      if (!track || !isLong || still) return

      if (reduced) {
        gsap.set(track, { yPercent: 0 })
        return
      }

      // Travel exactly the overflow, so the last frame is the page footer.
      const overflow = track.scrollHeight - self.clientHeight
      if (overflow <= 0) return

      gsap.fromTo(
        track,
        { y: 0 },
        {
          y: -overflow,
          ease: 'none',
          scrollTrigger: {
            trigger: self,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        },
      )
    },
    [isLong, still, reduced],
  )

  const screen = isLong ? (
    <div
      ref={scrollRef}
      className="relative w-full overflow-hidden bg-bg-subtle"
      style={{ aspectRatio: String(ratio) }}
    >
      <div ref={innerRef} className="absolute inset-x-0 top-0 will-change-transform">
        <Image
          src={asset.src}
          alt={alt}
          width={asset.width}
          height={asset.height}
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          blurDataURL={asset.blurDataURL}
          className="h-auto w-full"
        />
      </div>
    </div>
  ) : (
    <Image
      src={asset.src}
      alt={alt}
      width={asset.width}
      height={asset.height}
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      blurDataURL={asset.blurDataURL}
      className="h-auto w-full"
    />
  )

  if (isPhone) {
    return (
      <div
        className={cn('mx-auto w-full', className)}
        style={{ maxWidth: Math.min(maxWidth, 360) }}
      >
        <div className="relative rounded-[2.25rem] border border-line-strong bg-bg-elevated p-[0.4rem] shadow-[0_24px_60px_-24px_rgb(0_0_0/0.45)]">
          <div className="relative overflow-hidden rounded-[1.9rem] bg-bg">
            {/* Dynamic island */}
            <div
              aria-hidden
              className="absolute start-1/2 top-2 z-10 h-[1.15rem] w-[4.5rem] -translate-x-1/2 rounded-full bg-black/85"
            />
            {screen}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={cn('mx-auto w-full', className)} style={{ maxWidth }}>
      <div className="overflow-hidden rounded-[1rem] border border-line bg-bg-elevated shadow-[0_24px_60px_-28px_rgb(0_0_0/0.4)]">
        <div
          aria-hidden
          className="flex h-8 items-center gap-1.5 border-b border-line px-3"
        >
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="mx-auto h-3.5 w-1/3 rounded-full bg-line" />
        </div>
        {screen}
      </div>
    </div>
  )
}
