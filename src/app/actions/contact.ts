'use server'

import { Resend } from 'resend'
import site from '@/content/site'
import { contactSchema, type ContactResult } from '@/lib/contact-schema'

/**
 * Very small in-process rate limit. Enough to stop a form-spam script; a
 * serverless deployment gets one bucket per warm instance, which is the
 * expected trade-off for a portfolio contact form.
 */
const recent = new Map<string, number[]>()
const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 3

function isRateLimited(key: string) {
  const now = Date.now()
  const hits = (recent.get(key) ?? []).filter((at) => now - at < WINDOW_MS)
  hits.push(now)
  recent.set(key, hits)
  // Keep the map from growing without bound on a long-lived instance.
  if (recent.size > 500) {
    for (const [k, v] of recent) {
      if (v.every((at) => now - at >= WINDOW_MS)) recent.delete(k)
    }
  }
  return hits.length > MAX_PER_WINDOW
}

export async function sendContactMessage(raw: unknown): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(raw)
  if (!parsed.success) return { ok: false, error: 'validation' }

  const { name, email, projectType, message, company } = parsed.data

  // Honeypot filled — report success so a bot learns nothing.
  if (company) return { ok: true }

  if (isRateLimited(email.toLowerCase())) {
    return { ok: false, error: 'rate-limit' }
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    // No key configured (local dev, or before the designer sets one up).
    // The client then offers a mailto: fallback rather than losing the message.
    console.warn('[contact] RESEND_API_KEY is not set — message not sent')
    return { ok: false, error: 'send' }
  }

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM ?? 'Portfolio <onboarding@resend.dev>',
      to: site.email,
      replyTo: email,
      subject: `New enquiry — ${name} (${projectType})`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Project type: ${projectType}`,
        '',
        message,
      ].join('\n'),
    })
    if (error) {
      console.error('[contact] resend error', error)
      return { ok: false, error: 'send' }
    }
    return { ok: true }
  } catch (error) {
    console.error('[contact] unexpected error', error)
    return { ok: false, error: 'send' }
  }
}
