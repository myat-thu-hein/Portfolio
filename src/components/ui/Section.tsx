import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'
import { visibleSections, type SectionId } from '@/utils/content'

interface SectionProps {
  id: string
  children: ReactNode
  className?: string
  /** Background band. 'auto' alternates by the section's position on the page. */
  tone?: 'auto' | 'default' | 'elevated'
}

/** Page section; its heading must have the id `${id}-title` (SectionHeading does this). */
export function Section({ id, children, className, tone: toneProp = 'auto' }: SectionProps) {
  const tone = toneProp === 'auto' ? (visibleSections.indexOf(id as SectionId) % 2 === 1 ? 'elevated' : 'default') : toneProp
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        'relative py-20 outline-none sm:py-24 lg:py-28',
        tone === 'elevated' && 'bg-bg-elevated/60 dark:bg-bg-elevated/55',
        className,
      )}
    >
      {tone === 'elevated' && (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-line to-transparent" />
          {/* A soft light travels along the top edge */}
          <div
            aria-hidden
            className="animate-gradient pointer-events-none absolute inset-x-0 top-0 h-px bg-[length:200%_100%] bg-linear-to-r from-transparent via-accent/50 to-transparent"
          />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-line to-transparent" />
        </>
      )}
      <div className="container-page relative">{children}</div>
    </section>
  )
}
