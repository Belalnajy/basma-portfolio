'use client'

import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

/**
 * Single gate for every non-essential animation.
 *
 * Starts as `true` so the very first paint is the calm one: if a visitor has
 * reduced motion on, they never catch a frame of the full animation.
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(true)

  useEffect(() => {
    const media = window.matchMedia(QUERY)
    setReduced(media.matches)

    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return reduced
}
