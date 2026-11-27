import { AnimatePresence } from 'motion/react'
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { CommandPaletteContext } from '@/hooks/useCommandPalette'
import { CommandPalette } from './CommandPalette'

/** Provides open/close and the global Ctrl+K / ⌘K shortcut. Must sit inside the router. */
export function CommandPaletteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  // A new key per opening: reopening during the closing animation starts a fresh, empty palette
  // instead of reviving the closing one (with its old search text).
  const [instance, setInstance] = useState(0)
  const returnFocus = useRef<HTMLElement | null>(null)

  const open = useCallback(() => {
    const active = document.activeElement
    if (active instanceof HTMLElement && !active.closest('[data-command-palette]')) returnFocus.current = active
    setInstance((n) => n + 1)
    setIsOpen(true)
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
    // Give focus back right away (the dialog stays mounted briefly for its exit animation).
    // Commands that move focus on purpose (scrolling to a section) run after this.
    if (document.activeElement?.closest('[data-command-palette]')) returnFocus.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (isOpen) close()
        else open()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, open, close])

  const value = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close])
  return (
    <CommandPaletteContext.Provider value={value}>
      {children}
      <AnimatePresence>{isOpen && <CommandPalette key={instance} onClose={close} />}</AnimatePresence>
    </CommandPaletteContext.Provider>
  )
}
