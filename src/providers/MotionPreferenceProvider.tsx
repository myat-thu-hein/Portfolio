import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { MotionPreferenceContext } from '@/hooks/useMotionPreference'
import { readStorage, writeStorage } from '@/utils/storage'

const STORAGE_KEY = 'mth-motion'
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

/**
 * Combines the OS "reduce motion" setting with an on-site pause control (WCAG 2.2.2).
 * Adds `motion-paused` to <html> so CSS can pause ambient (looping) animations.
 */
export function MotionPreferenceProvider({ children }: { children: ReactNode }) {
  const [systemReduced, setSystemReduced] = useState(() => window.matchMedia(REDUCED_QUERY).matches)
  const [paused, setPausedState] = useState(() => readStorage(STORAGE_KEY) === 'paused')

  useEffect(() => {
    const mq = window.matchMedia(REDUCED_QUERY)
    const onChange = () => setSystemReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('motion-paused', paused)
  }, [paused])

  const setPaused = useCallback((next: boolean) => {
    setPausedState(next)
    writeStorage(STORAGE_KEY, next ? 'paused' : 'running')
  }, [])
  const togglePaused = useCallback(() => setPaused(!paused), [paused, setPaused])

  const value = useMemo(
    () => ({ systemReduced, paused, animate: !systemReduced && !paused, setPaused, togglePaused }),
    [systemReduced, paused, setPaused, togglePaused],
  )
  return <MotionPreferenceContext.Provider value={value}>{children}</MotionPreferenceContext.Provider>
}
