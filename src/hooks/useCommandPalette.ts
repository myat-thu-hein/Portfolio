import { createContext, useContext } from 'react'

export interface CommandPaletteValue {
  isOpen: boolean
  open: () => void
  close: () => void
}

export const CommandPaletteContext = createContext<CommandPaletteValue | null>(null)

export function useCommandPalette(): CommandPaletteValue {
  const ctx = useContext(CommandPaletteContext)
  if (!ctx) throw new Error('useCommandPalette must be used inside <CommandPaletteProvider>')
  return ctx
}

/** "⌘K" on Apple devices, "Ctrl K" elsewhere. */
export function paletteShortcutLabel(): string {
  const platform =
    (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ?? navigator.platform ?? ''
  return /mac|iphone|ipad/i.test(platform) ? '⌘K' : 'Ctrl K'
}
