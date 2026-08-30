import { cn } from '@/lib/utils'

/**
 * The wordmark is set in the display face rather than drawn as paths, so it
 * stays crisp at any size and remains real, selectable text.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'font-[family-name:var(--font-display)] text-[1.35rem] leading-none font-600 tracking-[-0.04em]',
        className,
      )}
      style={{ fontWeight: 600 }}
    >
      Basma
      <span className="text-accent">.</span>
    </span>
  )
}
