import { Check, ChevronDown, Languages } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { useI18n } from '@/i18n/context'
import { LANGUAGES } from '@/i18n/languages'
import type { Lang } from '@/types'
import { cn } from '@/utils/cn'

/** Dropdown on desktop. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])
  const menuId = useId()
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0]

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    const index = Math.max(0, LANGUAGES.findIndex((l) => l.code === lang))
    requestAnimationFrame(() => itemRefs.current[index]?.focus())
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open, lang])

  const close = (focusButton = true) => {
    setOpen(false)
    if (focusButton) buttonRef.current?.focus()
  }

  const choose = (code: Lang) => {
    setLang(code)
    close()
  }

  const onMenuKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = itemRefs.current.filter(Boolean) as HTMLButtonElement[]
    const index = items.indexOf(document.activeElement as HTMLButtonElement)
    if (e.key === 'Escape') {
      e.preventDefault()
      close()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      items[(index + 1) % items.length]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      items[(index - 1 + items.length) % items.length]?.focus()
    } else if (e.key === 'Home') {
      e.preventDefault()
      items[0]?.focus()
    } else if (e.key === 'End') {
      e.preventDefault()
      items[items.length - 1]?.focus()
    } else if (e.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        title={t.a11y.language}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' && !open) {
            e.preventDefault()
            setOpen(true)
          }
        }}
        className="flex h-10 items-center gap-1.5 rounded-full border border-transparent px-2.5 text-sm font-medium text-fg-muted transition-colors hover:border-line hover:bg-fg/5 hover:text-fg aria-expanded:border-line aria-expanded:bg-fg/5 aria-expanded:text-fg"
      >
        <Languages aria-hidden className="size-4" />
        <span aria-hidden className="font-mono text-xs tracking-wide">
          {current.short}
        </span>
        <span className="sr-only">
          {t.a11y.language} ({current.nativeName})
        </span>
        <ChevronDown aria-hidden className={cn('size-3.5 transition-transform', open && 'rotate-180')} />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            id={menuId}
            role="menu"
            aria-label={t.a11y.language}
            onKeyDown={onMenuKeyDown}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="glass absolute right-0 top-[calc(100%+0.5rem)] z-50 w-52 origin-top-right rounded-2xl border border-line p-1.5 shadow-lift"
          >
            {LANGUAGES.map((option, i) => {
              const selected = option.code === lang
              return (
                <button
                  key={option.code}
                  ref={(el) => {
                    itemRefs.current[i] = el
                  }}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  lang={option.code}
                  onClick={() => choose(option.code)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-offset-0',
                    selected ? 'bg-accent/10 text-fg' : 'text-fg-muted hover:bg-fg/5 hover:text-fg',
                  )}
                >
                  <span className="w-7 font-mono text-[0.6875rem] text-fg-subtle">{option.short}</span>
                  <span className="flex-1">
                    <span className="block font-medium leading-tight">{option.nativeName}</span>
                    {option.code !== 'en' && (
                      <span lang="en" className="block text-xs text-fg-subtle">
                        {option.englishName}
                      </span>
                    )}
                  </span>
                  {selected && <Check aria-hidden className="size-4 text-accent-fg" />}
                </button>
              )
            })}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Segmented control used inside the mobile menu. */
export function LanguageSegmented() {
  const { lang, setLang, t } = useI18n()
  return (
    <div role="group" aria-label={t.a11y.language} className="grid grid-cols-4 gap-1 rounded-2xl border border-line bg-bg-sunken/60 p-1">
      {LANGUAGES.map((option) => {
        const selected = option.code === lang
        return (
          <button
            key={option.code}
            type="button"
            aria-pressed={selected}
            lang={option.code}
            onClick={() => setLang(option.code)}
            className={cn(
              'rounded-xl px-2 py-2 text-sm font-medium transition-colors',
              selected ? 'bg-surface-strong text-fg shadow-soft' : 'text-fg-muted hover:text-fg',
            )}
          >
            {option.nativeName}
          </button>
        )
      })}
    </div>
  )
}
