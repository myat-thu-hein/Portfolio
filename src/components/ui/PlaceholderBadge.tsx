import { PencilLine } from 'lucide-react'
import { useI18n } from '@/i18n/context'
import { cn } from '@/utils/cn'

/** Small, clearly visible marker for content that still needs to be replaced. */
export function PlaceholderBadge({ className }: { className?: string }) {
  const { t } = useI18n()
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border border-dashed border-amber-500/60 bg-amber-500/10 px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300',
        className,
      )}
    >
      <PencilLine aria-hidden className="size-3" />
      {t.common.placeholder}
    </span>
  )
}
