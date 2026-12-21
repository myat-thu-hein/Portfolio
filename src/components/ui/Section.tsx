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
    <section id={id} aria-labelledby={`${id}-title`} className={cn('relative py-24 outline-none sm:py-28 lg:py-32', className)}>
      {/* Every other section gets a faint wash of colour at the top, for rhythm without hard bands */}
      {tone === 'elevated' && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(60%_100%_at_50%_0%,color-mix(in_oklab,var(--accent)_7%,transparent),transparent)]"
        />
      )}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-line to-transparent" />
      <div className="container-page relative">{children}</div>
    </section>
  )
}
