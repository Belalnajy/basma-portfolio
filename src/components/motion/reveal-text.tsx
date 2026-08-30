'use client'

import { useRef, type ElementType, type ReactNode } from 'react'
import SplitType from 'split-type'
import { cn } from '@/lib/utils'
import { EASE, gsap, useGsap } from './use-gsap'
import { usePrefersReducedMotion } from './reduced-motion'

type RevealTextProps = {
  children: ReactNode
  as?: ElementType
  className?: string
  /** Seconds to wait after the trigger fires. */
  delay?: number
  /** Reveal on mount instead of on scroll — for above-the-fold headings. */
  immediate?: boolean
  stagger?: number
}

/**
 * Line-by-line masked reveal.
 *
 * Splits into lines with SplitType and slides each one out from behind its own
 * overflow-hidden mask. Lines (rather than words or characters) keep Arabic
 * intact: splitting Arabic per character breaks the cursive joins.
 */
export function RevealText({
  children,
  as: Tag = 'div',
  className,
  delay = 0,
  immediate = false,
  stagger = 0.09,
}: RevealTextProps) {
  const reduced = usePrefersReducedMotion()
  const splitRef = useRef<SplitType | null>(null)

  const ref = useGsap(
    ({ self }) => {
      if (reduced) return

      const split = new SplitType(self as HTMLElement, {
        types: 'lines',
        lineClass: 'reveal-line',
      })
      splitRef.current = split
      if (!split.lines?.length) return

      // Wrap each line in a mask so the slide-in is clipped, not faded.
      split.lines.forEach((line) => {
        const mask = document.createElement('span')
        mask.className = 'reveal-mask'
        line.parentNode?.insertBefore(mask, line)
        mask.appendChild(line)
      })

      gsap.fromTo(
        split.lines,
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 0.95,
          ease: EASE,
          stagger,
          delay,
          scrollTrigger: immediate
            ? undefined
            : { trigger: self, start: 'top 92%', once: true },
        },
      )

      return () => split.revert()
    },
    [reduced, delay, immediate, stagger],
  )

  // No `opacity-0` in the server HTML: the hidden state is applied in a
  // layout effect (before paint) only when the animation is actually going to
  // run. Without JS the heading is plain, visible text.
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
