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
