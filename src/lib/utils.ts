/** Minimal class-name joiner — no runtime dependency needed. */
export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(' ')
}

/** Clamps a number into a range. */
export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

/** "01", "02", … for numbered sections. */
export function pad(n: number) {
  return String(n).padStart(2, '0')
}

/** Relative luminance per WCAG 2.1. */
function luminance(hex: string): number {
  const channels = hex.replace('#', '').match(/../g)
  if (!channels) return 0
  const [r, g, b] = channels.map((pair) => {
    const value = parseInt(pair, 16) / 255
    return value <= 0.03928
      ? value / 12.92
      : Math.pow((value + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** WCAG contrast ratio between two opaque hex colours (1–21). */
export function contrastRatio(a: string, b: string): number {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (high + 0.05) / (low + 0.05)
}

/**
 * Picks whichever candidate reads best on `background`.
 *
 * Case-study heroes are painted in each project's own colours, so a fixed
 * foreground token cannot be trusted: white on Smart & Fast's green is 2.8:1.
 */
export function readableOn(background: string, candidates: string[]): string {
  return candidates.reduce((best, candidate) =>
    contrastRatio(candidate, background) > contrastRatio(best, background)
      ? candidate
      : best,
  )
}

/** True when `foreground` meets WCAG AA on `background` for the given size. */
export function meetsAA(
  foreground: string,
  background: string,
  large = false,
): boolean {
  return contrastRatio(foreground, background) >= (large ? 3 : 4.5)
}
