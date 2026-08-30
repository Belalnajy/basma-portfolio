'use client'

import { useTranslations } from 'next-intl'
import site from '@/content/site'
import { projects } from '@/content'
import type { Locale } from '@/i18n/routing'
import { useDirection } from '@/components/motion/direction'
import { usePrefersReducedMotion } from '@/components/motion/reduced-motion'
import { gsap, useGsap } from '@/components/motion/use-gsap'

/**
 * Continuous capability marquee. Travels toward the reading-exit side, so it
 * scrolls right-to-left in English and left-to-right in Arabic.
 */
export function CapabilityMarquee({ locale }: { locale: Locale }) {
  const { sign } = useDirection()
  const reduced = usePrefersReducedMotion()
  useTranslations('home')

  const items = site.capabilities.map((c) => c[locale])
  // Separators borrow the project accents in turn, so the strip is a thread
  // of the palette rather than a row of identical dots.
  const accents = projects.map((project) => project.palette.accent)

  const ref = useGsap(
    ({ self }) => {
      if (reduced) return
      const track = self.querySelector<HTMLElement>('[data-marquee-track]')
      if (!track) return

      // Two identical copies sit side by side; travelling exactly half the
      // width lands the second copy where the first began — a seamless loop.
      const tween = gsap.to(track, {
        xPercent: -50 * sign,
        duration: 34,
        ease: 'none',
        repeat: -1,
      })

      const pause = () => tween.pause()
      const resume = () => tween.resume()
      self.addEventListener('mouseenter', pause)
      self.addEventListener('mouseleave', resume)
      return () => {
        self.removeEventListener('mouseenter', pause)
        self.removeEventListener('mouseleave', resume)
      }
    },
    [sign, reduced],
  )

  return (
    <div ref={ref} className="relative overflow-hidden border-y border-line py-6">
      {/* The marquee is decorative motion; the capabilities themselves are
          real content, so they are exposed as a plain list to assistive tech
          rather than labelling a div (which carries no role to label). */}
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div
        data-marquee-track
        className="flex w-max items-center gap-10 will-change-transform"
        aria-hidden
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-10">
            {items.map((item, index) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-10 text-[1.0625rem] whitespace-nowrap text-fg-muted"
              >
                {item}
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: accents[index % accents.length] }}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
