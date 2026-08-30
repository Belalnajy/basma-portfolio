'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePrefersReducedMotion } from './reduced-motion'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

let lenisInstance: Lenis | null = null

/** Lets any component drive the page scroll through the same instance. */
export function scrollTo(target: string | number | HTMLElement, offset = 0) {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset })
    return
  }
  if (typeof target === 'number') window.scrollTo({ top: target })
  else if (target instanceof HTMLElement)
    target.scrollIntoView({ behavior: 'smooth' })
}

/**
 * Smooth scrolling wired into GSAP's ticker so ScrollTrigger reads Lenis's
 * position on the same frame it is written — without this the two run on
 * separate clocks and pinned sections jitter.
 *
 * Disabled entirely under `prefers-reduced-motion`; native scrolling then
 * drives ScrollTrigger as usual.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const reduced = usePrefersReducedMotion()
  const pathname = usePathname()
  const rafRef = useRef<((time: number) => void) | null>(null)

  useEffect(() => {
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    })
    lenisInstance = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => lenis.raf(time * 1000)
    rafRef.current = raf
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      if (rafRef.current) gsap.ticker.remove(rafRef.current)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
      lenisInstance = null
    }
  }, [reduced])

  // Route changes swap the whole document height; ScrollTrigger has to be told.
  useEffect(() => {
    lenisInstance?.scrollTo(0, { immediate: true })
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [pathname])

  // Late-loading images change the page height after triggers were measured.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const images = Array.from(document.images).filter((img) => !img.complete)
    let pending = images.length
    const onSettle = () => {
      pending -= 1
      if (pending <= 0) refresh()
    }
    images.forEach((img) => {
      img.addEventListener('load', onSettle, { once: true })
      img.addEventListener('error', onSettle, { once: true })
    })
    return () => {
      window.removeEventListener('load', refresh)
      images.forEach((img) => {
        img.removeEventListener('load', onSettle)
        img.removeEventListener('error', onSettle)
      })
    }
  }, [pathname])

  return <>{children}</>
}
