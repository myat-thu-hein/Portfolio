import { Moon, Sun } from 'lucide-react'
import { originOf, useTheme } from '@/hooks/useTheme'
import { useI18n } from '@/i18n/context'
import { cn } from '@/utils/cn'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme()
  const { t } = useI18n()
  const label = theme === 'dark' ? t.a11y.switchToLight : t.a11y.switchToDark

  return (
    <button
      type="button"
      onClick={(e) => toggleTheme(originOf(e.currentTarget))}
      aria-label={label}
      title={label}
      className={cn(
        'relative grid size-10 place-items-center overflow-hidden rounded-full border border-transparent text-fg-muted transition-colors hover:border-line hover:bg-fg/5 hover:text-fg',
        className,
      )}
    >
      <Sun
        aria-hidden
        className={cn('size-[1.125rem] transition-all duration-500', theme === 'dark' ? 'rotate-0 scale-100' : '-rotate-90 scale-0 opacity-0')}
      />
      <Moon
        aria-hidden
        className={cn(
          'absolute size-[1.125rem] transition-all duration-500',
          theme === 'dark' ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100',
        )}
      />
    </button>
  )
}
