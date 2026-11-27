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
      <p className={cn('mb-4 flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-fg', align === 'center' && 'justify-center')}>
        <span className="text-fg-subtle">{index}</span>
        {/* Draws in when the heading is revealed */}
        <span
          aria-hidden
          className="h-px w-8 origin-left scale-x-0 bg-linear-to-r from-accent to-accent-2 transition-transform delay-200 duration-700 ease-out in-data-revealed:scale-x-100"
        />
        <span>{eyebrow}</span>
      </p>
      <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-fg-muted sm:text-lg">{subtitle}</p>}
      {children}
    </Reveal>
  )
}
