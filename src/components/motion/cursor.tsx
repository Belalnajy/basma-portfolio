'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { gsap } from 'gsap'
import { usePrefersReducedMotion } from './reduced-motion'

const FINE_POINTER = '(hover: hover) and (pointer: fine)'

function subscribePointer(onChange: () => void) {
  const media = window.matchMedia(FINE_POINTER)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function hasFinePointer() {
  return window.matchMedia(FINE_POINTER).matches
}

/**
 * Custom cursor for fine-pointer devices.
 *
 * Reads intent from `data-cursor` on whatever is hovered, so components opt in
 * declaratively rather than this file knowing about every page.
 *   data-cursor="hover" — grow
 *   data-cursor="view"  — grow and show the label from `data-cursor-label`
 *   data-cursor="hide"  — hide entirely (over forms and text inputs)
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  // Pointer capability is an external store, not derived state; the server
  // snapshot is `false` so no cursor markup is emitted for touch devices.
  const finePointer = useSyncExternalStore(
    subscribePointer,
    hasFinePointer,
    () => false,
  )
  const [label, setLabel] = useState('')
  const [mode, setMode] = useState<'default' | 'hover' | 'view' | 'hide'>(
    'default',
  )
  const reduced = usePrefersReducedMotion()
  const enabled = finePointer && !reduced

  useEffect(() => {
    if (!enabled) return
    const node = dotRef.current
    if (!node) return

    const xTo = gsap.quickTo(node, 'x', { duration: 0.32, ease: 'power3.out' })
    const yTo = gsap.quickTo(node, 'y', { duration: 0.32, ease: 'power3.out' })

    const onMove = (event: MouseEvent) => {
      xTo(event.clientX)
      yTo(event.clientY)

      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-cursor]',
      )
      if (target) {
        const next = target.dataset.cursor as typeof mode
        setMode(next ?? 'hover')
        setLabel(next === 'view' ? (target.dataset.cursorLabel ?? '') : '')
      } else {
        setMode('default')
        setLabel('')
      }
    }

    const onLeave = () => setMode('hide')

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  const size = mode === 'view' ? 72 : mode === 'hover' ? 44 : 12

  return (
    <div
      ref={dotRef}
      aria-hidden
      className="pointer-events-none fixed start-0 top-0 z-[100] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full mix-blend-difference md:flex"
      style={{
        width: size,
        height: size,
        marginInlineStart: -size / 2,
        marginTop: -size / 2,
        backgroundColor: mode === 'view' ? 'transparent' : '#f6f5f2',
        border: mode === 'view' ? '1px solid #f6f5f2' : 'none',
        opacity: mode === 'hide' ? 0 : 1,
        transition:
          'width 260ms var(--ease-out), height 260ms var(--ease-out), margin 260ms var(--ease-out), opacity 200ms linear, background-color 260ms linear',
      }}
    >
      {label ? (
        <span className="text-[11px] font-medium tracking-wide text-[#f6f5f2]">
          {label}
        </span>
      ) : null}
    </div>
  )
}
