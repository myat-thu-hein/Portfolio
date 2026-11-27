import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { ThemeContext, type Theme, type ThemeOrigin } from '@/hooks/useTheme'
import { writeStorage } from '@/utils/storage'

const STORAGE_KEY = 'mth-theme'

function readInitialTheme(): Theme {
  // index.html applies the saved theme before React loads; mirror it here.
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute('content', theme === 'dark' ? '#0B1120' : '#F8FAFC')
  })
}

function motionAllowed() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !document.documentElement.classList.contains('motion-paused')
}

/**
 * Dark / light theme. Switching uses a circular reveal (View Transitions API) from the
 * control that triggered it, a short colour cross-fade where that API is missing, and an
 * instant swap when the visitor prefers reduced motion.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readInitialTheme)

  const setTheme = useCallback((next: Theme, origin?: ThemeOrigin) => {
    const commit = () => {
      applyTheme(next)
      setThemeState(next)
    }
    writeStorage(STORAGE_KEY, next)
    const root = document.documentElement

    if (!motionAllowed()) {
      commit()
      return
    }

    if (!document.startViewTransition) {
      root.classList.add('theme-fade')
      commit()
      window.setTimeout(() => root.classList.remove('theme-fade'), 400)
      return
    }

    root.classList.add('theme-vt')
    const transition = document.startViewTransition(() => flushSync(commit))
    // A skipped transition rejects these promises; swallow that so nothing reaches the console.
    transition.ready.then(() => {
      const x = origin?.x ?? window.innerWidth / 2
      const y = origin?.y ?? 0
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    }, () => {})
    const cleanup = () => root.classList.remove('theme-vt')
    transition.finished.then(cleanup, cleanup)
  }, [])

  const toggleTheme = useCallback((origin?: ThemeOrigin) => setTheme(theme === 'dark' ? 'light' : 'dark', origin), [theme, setTheme])

  const value = useMemo(() => ({ theme, toggleTheme, setTheme }), [theme, toggleTheme, setTheme])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
