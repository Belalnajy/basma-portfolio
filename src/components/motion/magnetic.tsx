'use client'

import { useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { cn } from '@/lib/utils'
import { usePrefersReducedMotion } from './reduced-motion'

/**
 * Pulls an element slightly toward the pointer. Fine-pointer devices only —
 * on touch there is no hover state to pull toward.
 */
export function Magnetic({
  children,
  className,
  strength = 0.28,
}: {
  children: ReactNode
  className?: string
  strength?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduced = usePrefersReducedMotion()

  const onMove = (event: React.MouseEvent<HTMLSpanElement>) => {
    const node = ref.current
    if (!node || reduced) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const rect = node.getBoundingClientRect()
    gsap.to(node, {
      x: (event.clientX - (rect.left + rect.width / 2)) * strength,
      y: (event.clientY - (rect.top + rect.height / 2)) * strength,
      duration: 0.5,
      ease: 'power3.out',
    })
  }

  const onLeave = () => {
    const node = ref.current
    if (!node) return
    gsap.to(node, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' })
  }

  return (
    <span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cn('inline-block', className)}
    >
      {children}
    </span>
  )
}
