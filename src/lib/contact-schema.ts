import { z } from 'zod'

export const projectTypes = [
  'web',
  'mobile',
  'both',
  'designSystem',
  'other',
] as const

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.email().max(200),
  projectType: z.enum(projectTypes),
  message: z.string().trim().min(20).max(4000),
  /** Honeypot — real people never fill this. Left optional (rather than
   * defaulted) so the form's input and output types stay identical. */
  company: z.string().max(0).optional(),
})

export type ContactInput = z.input<typeof contactSchema>
export type ContactValues = z.output<typeof contactSchema>

export type ContactResult =
  | { ok: true }
  | { ok: false; error: 'validation' | 'send' | 'rate-limit' }
