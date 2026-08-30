import { cn } from '@/lib/utils'

/**
 * The wordmark is set in the display face rather than drawn as paths, so it
 * stays crisp at any size and remains real, selectable text.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    // `dir="ltr"` keeps the trailing period attached to the name: a period is
    // a bidi-neutral character and would otherwise flip to the left in Arabic.
    <span
      dir="ltr"
      className={cn(
        'inline-block font-[family-name:var(--font-display)] text-[1.35rem] leading-none tracking-[-0.04em]',
        className,
      )}
      style={{ fontWeight: 600 }}
    >
      Basma
      <span className="text-accent">.</span>
    </span>
  )
}
