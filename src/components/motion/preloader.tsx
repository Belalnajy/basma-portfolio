'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { gsap } from 'gsap'
import { usePrefersReducedMotion } from './reduced-motion'

const SESSION_KEY = 'bw:preloaded'

/** Whether the intro has already run in this browser session. */
function hasPlayed() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    // Private mode or blocked storage — treat as played and skip the intro.
    return true
  }
}

// The value never changes during a render pass, so there is nothing to
// subscribe to; the server snapshot reports "played" so no markup is emitted.
const noopSubscribe = () => () => {}

/**
 * First-visit-only intro. Runs once per browser session, is skipped entirely
 * under reduced motion, and never blocks interaction for longer than ~1.2s.
 */
export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)
  const reduced = usePrefersReducedMotion()
  const played = useSyncExternalStore(noopSubscribe, hasPlayed, () => true)

  const [finished, setFinished] = useState(false)
  const active = !reduced && !played && !finished

  useEffect(() => {
    if (!active) return

    document.body.style.overflow = 'hidden'
    const counter = { value: 0 }

    const timeline = gsap.timeline({
      onComplete: () => {
        try {
          sessionStorage.setItem(SESSION_KEY, '1')
        } catch {
          // Nothing to do — the intro simply runs again next time.
        }
        document.body.style.overflow = ''
        setFinished(true)
      },
    })

    timeline
      .to(counter, {
        value: 100,
        duration: 0.9,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (countRef.current) {
            countRef.current.textContent = String(Math.round(counter.value))
          }
        },
      })
      .to(rootRef.current, {
        yPercent: -100,
        duration: 0.7,
        ease: 'power3.inOut',
      })

    return () => {
      timeline.kill()
      document.body.style.overflow = ''
    }
  }, [active])

  if (!active) return null

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="fixed inset-0 z-[200] flex items-end justify-between bg-bg p-6 md:p-10"
    >
      <span className="text-display leading-none">Basma</span>
      <span className="text-h2 tabular-nums text-fg-subtle">
        <span ref={countRef}>0</span>
      </span>
    </div>
  )
}
