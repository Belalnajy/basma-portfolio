'use client'

import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { EASE, gsap, useGsap } from './use-gsap'
import { usePrefersReducedMotion } from './reduced-motion'
import { useDirection } from './direction'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  /** Direction the content travels in from. `start`/`end` mirror in RTL. */
  from?: 'bottom' | 'start' | 'end'
  distance?: number
  /** Stagger direct children instead of moving the block as one. */
  stagger?: number | false
}

/** Generic scroll-triggered entrance for blocks, cards and lists. */
export function Reveal({
  children,
  className,
  delay = 0,
  from = 'bottom',
  distance = 28,
  stagger = false,
}: RevealProps) {
  const reduced = usePrefersReducedMotion()
  const { sign } = useDirection()

  const ref = useGsap(
    ({ self }) => {
      const targets =
        stagger === false ? [self] : Array.from(self.children as HTMLCollection)
      if (!targets.length) return

      if (reduced) return

      const offset =
        from === 'bottom'
          ? { y: distance }
          : { x: (from === 'start' ? -distance : distance) * sign }

      // `fromTo` renders its start state immediately, so the hidden state is
      // applied client-side in a layout effect rather than baked into the
      // HTML. Without JS — or if GSAP fails to load — the content is simply
      // visible, which is the correct fallback for real content.
      gsap.fromTo(
        targets,
        { opacity: 0, ...offset },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.85,
          ease: EASE,
          delay,
          stagger: stagger === false ? 0 : stagger,
          scrollTrigger: { trigger: self, start: 'top 92%', once: true },
        },
      )
    },
    [reduced, sign, from, distance, delay, stagger],
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
