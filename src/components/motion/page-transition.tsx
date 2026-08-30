'use client'

import { AnimatePresence, motion } from 'motion/react'
import { usePathname } from 'next/navigation'
import { usePrefersReducedMotion } from './reduced-motion'
import { EASE_ARRAY } from './use-gsap'

/**
 * Fades the page on route change. Kept deliberately short: a transition that
 * outlasts the navigation makes the site feel slower, not richer.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const reduced = usePrefersReducedMotion()

  if (reduced) return <>{children}</>

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.32, ease: EASE_ARRAY }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
