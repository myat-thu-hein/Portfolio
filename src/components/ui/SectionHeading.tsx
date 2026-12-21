import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  id: string
  index: string
  eyebrow: string
  title: ReactNode
  subtitle?: ReactNode
  align?: 'left' | 'center'
  className?: string
  /** Drop the default bottom margin (when the heading sits in a row with other content) */
  flush?: boolean
  children?: ReactNode
}

export function SectionHeading({ id, index, eyebrow, title, subtitle, align = 'left', className, flush, children }: SectionHeadingProps) {
  return (
    <Reveal className={cn('max-w-3xl', !flush && 'mb-12 lg:mb-16', align === 'center' && 'mx-auto text-center', className)}>
      <p
        className={cn(
          'card mb-5 inline-flex items-center gap-2.5 rounded-full py-1 pl-1.5 pr-3.5 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-fg-muted',
        )}
      >
        <span className="rounded-full bg-accent/12 px-2 py-0.5 text-accent-fg ring-1 ring-accent/25">{index}</span>
        <span>{eyebrow}</span>
      </p>
      <h2
        id={`${id}-title`}
        className="text-display text-[2.125rem] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-[3.5rem]"
      >
        {title}
      </h2>
      {subtitle && <p className="mt-5 max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">{subtitle}</p>}
      {children}
    </Reveal>
  )
}
