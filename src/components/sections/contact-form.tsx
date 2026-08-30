'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { motion } from 'motion/react'
import { sendContactMessage } from '@/app/actions/contact'
import {
  contactSchema,
  projectTypes,
  type ContactValues,
} from '@/lib/contact-schema'
import site from '@/content/site'
import { cn } from '@/lib/utils'
import { EASE_ARRAY } from '@/components/motion/use-gsap'

type Status = 'idle' | 'sending' | 'sent' | 'error'

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p role="alert" className="mt-1.5 text-caption text-red-500">
      {message}
    </p>
  )
}

// A border tint alone is not a sufficient focus indicator; keep a real ring.
const fieldClass =
  'w-full rounded-xl border border-line bg-bg-elevated px-4 py-3 text-[0.9375rem] text-fg transition-colors placeholder:text-fg-subtle focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

export function ContactForm() {
  const t = useTranslations('contact')
  const [status, setStatus] = useState<Status>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { projectType: 'web', company: '' },
  })

  const onSubmit = handleSubmit(async (values) => {
    setStatus('sending')
    const result = await sendContactMessage(values)
    if (result.ok) {
      setStatus('sent')
      reset()
    } else {
      setStatus('error')
    }
  })

  // Map zod's issue codes onto localised copy — the schema stays language-free.
  const messageFor = (name: keyof ContactValues) => {
    const error = errors[name]
    if (!error) return undefined
    if (name === 'email') return t('invalidEmail')
    if (error.type === 'too_small') {
      return name === 'message' ? t('tooShort') : t('required')
    }
    return t('required')
  }

  if (status === 'sent') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_ARRAY }}
        className="surface-card flex flex-col items-start gap-3 p-8"
        role="status"
      >
        <span className="grid size-11 place-items-center rounded-full bg-accent-soft text-accent">
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="m4 12 5 5L20 6" />
          </svg>
        </span>
        <h3 className="text-h3">{t('successTitle')}</h3>
        <p className="text-fg-muted">{t('successBody')}</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-2 border-b border-line-strong pb-0.5 text-[0.9375rem] transition-colors hover:border-accent hover:text-accent"
        >
          {t('sendAnother')}
        </button>
      </motion.div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      data-cursor="hide"
      className="surface-card flex flex-col gap-5 p-6 md:p-8"
    >
      <h2 className="text-h3">{t('formTitle')}</h2>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden className="absolute h-0 w-0 overflow-hidden opacity-0">
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex={-1} autoComplete="off" {...register('company')} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label-eyebrow mb-2 block">
            {t('name')}
          </label>
          <input
            id="name"
            autoComplete="name"
            placeholder={t('namePlaceholder')}
            aria-invalid={Boolean(errors.name)}
            className={cn(fieldClass, errors.name && 'border-red-500/60')}
            {...register('name')}
          />
          <FieldError message={messageFor('name')} />
        </div>

        <div>
          <label htmlFor="email" className="label-eyebrow mb-2 block">
            {t('emailLabel')}
          </label>
          <input
            id="email"
            type="email"
            dir="ltr"
            autoComplete="email"
            placeholder={t('emailPlaceholder')}
            aria-invalid={Boolean(errors.email)}
            className={cn(fieldClass, 'text-start', errors.email && 'border-red-500/60')}
            {...register('email')}
          />
          <FieldError message={messageFor('email')} />
        </div>
      </div>

      <div>
        <label htmlFor="projectType" className="label-eyebrow mb-2 block">
          {t('projectType')}
        </label>
        <select
          id="projectType"
          className={fieldClass}
          {...register('projectType')}
        >
          {projectTypes.map((type) => (
            <option key={type} value={type}>
              {t(`types.${type}`)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="label-eyebrow mb-2 block">
          {t('message')}
        </label>
        <textarea
          id="message"
          rows={6}
          placeholder={t('messagePlaceholder')}
          aria-invalid={Boolean(errors.message)}
          className={cn(fieldClass, 'resize-y', errors.message && 'border-red-500/60')}
          {...register('message')}
        />
        <FieldError message={messageFor('message')} />
      </div>

      {status === 'error' ? (
        <div role="alert" className="rounded-xl border border-red-500/40 bg-red-500/5 p-4">
          <p className="text-[0.9375rem] font-medium">{t('errorTitle')}</p>
          <p className="mt-1 text-caption text-fg-muted">{t('errorBody')}</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-2 inline-block text-caption text-accent underline underline-offset-4"
          >
            {site.email}
          </a>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-1 rounded-[var(--radius-pill)] bg-fg px-6 py-3.5 text-[1rem] text-bg transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === 'sending' ? t('sending') : t('send')}
      </button>
    </form>
  )
}
