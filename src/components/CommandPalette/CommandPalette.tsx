import { CornerDownLeft, Search } from 'lucide-react'
import { m, useIsPresent } from 'motion/react'
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { useI18n } from '@/i18n/context'
import { cn } from '@/utils/cn'
import { format } from '@/utils/localize'
import { usePaletteCommands, type PaletteCommand, type PaletteGroup } from './usePaletteCommands'

const GROUP_ORDER: PaletteGroup[] = ['navigation', 'actions', 'projects', 'preferences', 'links']

const normalize = (text: string) => text.toLocaleLowerCase().normalize('NFKD')

/** Simple ranking: label prefix > word prefix > label contains > keyword contains. */
function score(command: PaletteCommand, query: string): number {
  if (!query) return 1
  const label = normalize(command.label)
  if (label.startsWith(query)) return 4
  if (label.split(/\s+/).some((word) => word.startsWith(query))) return 3
  if (label.includes(query)) return 2
  if (normalize(command.keywords).includes(query)) return 1
  return 0
}

interface CommandPaletteProps {
  onClose: () => void
}

/**
 * Searchable list of pages and actions. Keyboard: type to filter, ↑/↓ (Home/End) to move,
 * Enter to run, Esc to close. Implements the ARIA combobox + listbox pattern.
 */
export function CommandPalette({ onClose }: CommandPaletteProps) {
  const { t } = useI18n()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [notice, setNotice] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const listId = useId()
  // Unlock scrolling as soon as closing starts, so a chosen section can scroll into view.
  useLockBodyScroll(useIsPresent())

  const commands = usePaletteCommands(() => setNotice(t.palette.emailCopied))
  const q = normalize(query.trim())

  const results = useMemo(() => {
    const matches = commands.map((command) => ({ command, rank: score(command, q) })).filter((r) => r.rank > 0)
    if (q) matches.sort((a, b) => b.rank - a.rank)
    else matches.sort((a, b) => GROUP_ORDER.indexOf(a.command.group) - GROUP_ORDER.indexOf(b.command.group))
    return matches.map((r) => r.command)
  }, [commands, q])

  const safeIndex = Math.min(activeIndex, Math.max(0, results.length - 1))
  const optionId = (index: number) => `${listId}-option-${index}`

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // Keep the active option visible.
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`#${CSS.escape(optionId(safeIndex))}`)?.scrollIntoView({ block: 'nearest' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [safeIndex, results.length])

  const runCommand = (command: PaletteCommand | undefined) => {
    if (!command) return
    if (command.id === 'copy-email') {
      command.run() // stay open to show the confirmation
      return
    }
    onClose()
    command.run()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = results.length - 1
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex(safeIndex >= last ? 0 : safeIndex + 1)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex(safeIndex <= 0 ? last : safeIndex - 1)
    } else if (e.key === 'Home' && results.length) {
      e.preventDefault()
      setActiveIndex(0)
    } else if (e.key === 'End' && results.length) {
      e.preventDefault()
      setActiveIndex(last)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      runCommand(results[safeIndex])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'Tab') {
      // Focus stays in the search field (the only control in the dialog).
      e.preventDefault()
    }
  }

  let previousGroup: PaletteGroup | undefined

  return (
    <m.div
      className="fixed inset-0 z-[70] flex items-start justify-center px-3 pt-[12vh] sm:px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <div aria-hidden className="absolute inset-0 bg-bg/70 backdrop-blur-sm" onClick={onClose} />
      <m.div
        data-command-palette
        role="dialog"
        aria-modal="true"
        aria-label={t.palette.title}
        onKeyDown={onKeyDown}
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="border-gradient relative flex max-h-[min(34rem,76vh)] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-line bg-bg-elevated shadow-lift"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search aria-hidden className="size-4 shrink-0 text-fg-subtle" />
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={results.length ? optionId(safeIndex) : undefined}
            aria-autocomplete="list"
            aria-label={t.palette.title}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
              setNotice('')
            }}
            placeholder={t.palette.placeholder}
            autoComplete="off"
            spellCheck={false}
            className="h-14 min-w-0 flex-1 bg-transparent text-base text-fg outline-none placeholder:text-fg-subtle"
          />
          <kbd className="hidden rounded-md border border-line px-1.5 py-0.5 font-mono text-[0.6875rem] text-fg-subtle sm:block">Esc</kbd>
        </div>

        <ul ref={listRef} id={listId} role="listbox" aria-label={t.palette.title} className="flex-1 overflow-y-auto overscroll-contain p-2">
          {results.map((command, index) => {
            const showGroup = !q && command.group !== previousGroup
            previousGroup = command.group
            const Icon = command.icon
            const active = index === safeIndex
            return (
              <li key={command.id} role="presentation">
                {showGroup && (
                  <p role="presentation" className="px-3 pb-1.5 pt-3 label-caps text-fg-subtle first:pt-1">
                    {t.palette.groups[command.group]}
                  </p>
                )}
                <div
                  id={optionId(index)}
                  role="option"
                  aria-selected={active}
                  onPointerMove={() => index !== safeIndex && setActiveIndex(index)}
                  onClick={() => runCommand(command)}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors',
                    active ? 'bg-accent/12 text-fg' : 'text-fg-muted',
                  )}
                >
                  <span
                    className={cn(
                      'grid size-8 shrink-0 place-items-center rounded-lg border',
                      active ? 'border-accent/40 text-accent-fg' : 'border-line text-fg-subtle',
                    )}
                  >
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1 truncate">{command.label}</span>
                  {active && <CornerDownLeft aria-hidden className="size-3.5 shrink-0 text-fg-subtle" />}
                </div>
              </li>
            )
          })}
          {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-fg-muted">{format(t.palette.empty, { query })}</li>}
        </ul>

        <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5 text-[0.6875rem] text-fg-subtle">
          <p role="status" className="truncate text-emerald-600 dark:text-emerald-400">
            {notice}
          </p>
          <p aria-hidden className="hidden shrink-0 items-center gap-3 sm:flex">
            <span>
              <kbd className="font-mono">↑↓</kbd> {t.palette.hints.navigate}
            </span>
            <span>
              <kbd className="font-mono">↵</kbd> {t.palette.hints.select}
            </span>
            <span>
              <kbd className="font-mono">esc</kbd> {t.palette.hints.close}
            </span>
          </p>
        </div>
      </m.div>
    </m.div>
  )
}
