import { Pause, Play } from 'lucide-react'
import { useMotionPreference } from '@/hooks/useMotionPreference'
import { useI18n } from '@/i18n/context'
import { cn } from '@/utils/cn'

/**
 * Pause / play the site's decorative animations (WCAG 2.2.2 "Pause, Stop, Hide").
 * Hidden when the OS already asks for reduced motion (nothing is animating then).
 */
export function MotionToggle({ className }: { className?: string }) {
  const { t } = useI18n()
  const { paused, systemReduced, togglePaused } = useMotionPreference()
  if (systemReduced) return null
  const label = paused ? t.a11y.playAnimations : t.a11y.pauseAnimations

  return (
    <button
      type="button"
      onClick={togglePaused}
      className={cn(
        'glass inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs font-medium text-fg-muted transition-colors hover:border-line-strong hover:text-fg',
        className,
      )}
    >
      {paused ? <Play aria-hidden className="size-3.5" /> : <Pause aria-hidden className="size-3.5" />}
      {label}
    </button>
  )
}
