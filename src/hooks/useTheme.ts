import { createContext, useContext } from 'react'

export type Theme = 'dark' | 'light'

/** Screen point the theme change animates out from (e.g. the toggle button). */
export interface ThemeOrigin {
  x: number
  y: number
}

export interface ThemeContextValue {
  theme: Theme
  toggleTheme: (origin?: ThemeOrigin) => void
  setTheme: (theme: Theme, origin?: ThemeOrigin) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}

/** Centre of an element, for use as a ThemeOrigin. */
export function originOf(el: Element | null): ThemeOrigin | undefined {
  if (!el) return undefined
  const r = el.getBoundingClientRect()
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
}
