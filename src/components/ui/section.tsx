import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Section({
  children,
  className,
  id,
  as: Tag = 'section',
}: {
  children: ReactNode
  className?: string
  id?: string
  as?: 'section' | 'div' | 'footer' | 'header'
}) {
  return (
    <Tag id={id} className={cn('py-20 md:py-32', className)}>
      {children}
    </Tag>
  )
}

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <p className={cn('label-eyebrow mb-4 flex items-center gap-2.5', className)}>
      <span aria-hidden className="h-px w-6 bg-accent" />
      <span className="text-accent">{children}</span>
    </p>
  )
}
