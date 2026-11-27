import { cn } from '@/utils/cn'

/** Small "live" indicator (availability badges). Decorative. */
export function PulseDot({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('relative flex size-2 shrink-0', className)}>
      <span className="animate-ping-slow absolute inline-flex size-full rounded-full bg-emerald-500" />
      <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
    </span>
  )
}
