'use client'

import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

/**
 * Scopes a GSAP context to a container ref and reverts every tween and
 * ScrollTrigger it created on cleanup — the only reliable way to avoid
 * orphaned triggers across client-side navigations.
 */
export function useGsap(
  setup: (context: {
    self: HTMLElement
    gsap: typeof gsap
    ScrollTrigger: typeof ScrollTrigger
  }) => void,
  deps: unknown[] = [],
) {
  const ref = useRef<HTMLElement | null>(null)

  useIsomorphicLayoutEffect(() => {
    const self = ref.current
    if (!self) return

    const ctx = gsap.context(() => setup({ self, gsap, ScrollTrigger }), self)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref as RefObject<never>
}

export { gsap, ScrollTrigger, useIsomorphicLayoutEffect }

/** The project's single easing curve, matched to the CSS token. */
export const EASE = 'power3.out'
export const EASE_ARRAY = [0.22, 1, 0.36, 1] as const
