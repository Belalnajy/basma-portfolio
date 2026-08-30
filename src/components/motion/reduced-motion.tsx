'use client'

import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches
}

/**
 * Single gate for every non-essential animation.
 *
 * The server snapshot is `true` so the very first paint is the calm one: a
 * visitor with reduced motion enabled never catches a frame of the full
 * animation. `useSyncExternalStore` is the right primitive here — matchMedia
 * is an external store, not derived state.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, () => true)
}
