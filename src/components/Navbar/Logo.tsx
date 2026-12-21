import { personalInfo } from '@/data/personalInfo'
import { cn } from '@/utils/cn'

export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'border-gradient grid size-9 place-items-center rounded-full bg-surface-strong font-mono text-[0.6875rem] font-bold tracking-tight shadow-soft',
        className,
      )}
    >
      <span className="text-gradient">{personalInfo.initials}</span>
    </span>
  )
}

export function Wordmark({ className, ...rest }: { className?: string; 'aria-hidden'?: boolean }) {
  return (
    <span lang="en" {...rest} className={cn('text-[0.8125rem] font-semibold uppercase tracking-[0.2em] text-fg', className)}>
      {personalInfo.name}
    </span>
  )
}
