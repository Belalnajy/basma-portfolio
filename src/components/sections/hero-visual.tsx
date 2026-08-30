'use client'

import { projects } from '@/content'
import { cn } from '@/lib/utils'
import { gsap, useGsap } from '@/components/motion/use-gsap'
import { usePrefersReducedMotion } from '@/components/motion/reduced-motion'
import { useDirection } from '@/components/motion/direction'

/**
 * Abstract composition for the hero.
 *
 * Every colour here is pulled from a real project palette, so the hero is
 * literally tinted by the work underneath it rather than by decoration
 * invented for the page. Built from soft radial gradients rather than blurred
 * elements — same look, far cheaper to composite.
 */

type Blob = {
  color: string
  size: number
  x: number
  y: number
  opacity: number
  drift: [number, number]
  duration: number
}

const PALETTE = projects.map((project) => project.palette.accent)

// Kept in the outer edge of the frame: the headline needs clean ground, and a
// composition that drifts under the text reads as haze rather than intent.
const BLOBS: Blob[] = [
  { color: PALETTE[0], size: 26, x: 88, y: 20, opacity: 0.55, drift: [4, -6], duration: 17 },
  { color: PALETTE[1], size: 22, x: 104, y: 52, opacity: 0.5, drift: [-5, 4], duration: 21 },
  { color: PALETTE[2], size: 19, x: 86, y: 78, opacity: 0.45, drift: [5, 5], duration: 19 },
  { color: PALETTE[5], size: 16, x: 108, y: 12, opacity: 0.4, drift: [-4, 6], duration: 23 },
]

export function HeroVisual({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion()
  const { sign, isRtl } = useDirection()

  // Fade the whole composition out toward the reading start, so the heading
  // always sits on flat background regardless of direction.
  const fade = `linear-gradient(to ${isRtl ? 'left' : 'right'}, transparent 0%, rgba(0,0,0,0.35) 34%, black 62%)`

  const ref = useGsap(
    ({ self }) => {
      if (reduced) return
      const nodes = self.querySelectorAll<HTMLElement>('[data-blob]')

      nodes.forEach((node, index) => {
        const blob = BLOBS[index]
        if (!blob) return
        // Each blob drifts on its own clock, so the composition never settles
        // into a visible loop.
        gsap.to(node, {
          xPercent: blob.drift[0] * sign,
          yPercent: blob.drift[1],
          duration: blob.duration,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })
      })
    },
    [reduced, sign],
  )

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      style={{ maskImage: fade, WebkitMaskImage: fade }}
    >
      {/* Structural grid — a quiet reminder of what the work is made of. */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {BLOBS.map((blob, index) => (
        <div
          key={index}
          data-blob
          className="absolute rounded-full will-change-transform"
          style={{
            width: `${blob.size}rem`,
            height: `${blob.size}rem`,
            insetInlineStart: `${blob.x}%`,
            top: `${blob.y}%`,
            marginInlineStart: `-${blob.size / 2}rem`,
            marginTop: `-${blob.size / 2}rem`,
            opacity: blob.opacity,
            background: `radial-gradient(circle at 50% 50%, ${blob.color} 0%, transparent 68%)`,
          }}
        />
      ))}
    </div>
  )
}

/**
 * The nine project accents as a single strip.
 *
 * Doubles as a legend for the composition above: every colour in the hero
 * belongs to a project further down the page.
 */
export function PaletteStrip({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-1.5', className)} aria-hidden>
      {projects.map((project) => (
        <span
          key={project.slug}
          className="h-1.5 w-6 rounded-full transition-transform duration-500 hover:scale-y-150"
          style={{ backgroundColor: project.palette.accent }}
        />
      ))}
    </div>
  )
}
