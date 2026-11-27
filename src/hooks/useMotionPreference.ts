import { createContext, useContext } from 'react'

export interface MotionPreferenceValue {
  /** The operating system asks for reduced motion */
  systemReduced: boolean
  /** The visitor paused decorative animations on this site */
  paused: boolean
  /** True when decorative / ambient animation should run */
  animate: boolean
  setPaused: (paused: boolean) => void
  togglePaused: () => void
}

export const MotionPreferenceContext = createContext<MotionPreferenceValue | null>(null)

export function useMotionPreference(): MotionPreferenceValue {
  const ctx = useContext(MotionPreferenceContext)
  if (!ctx) throw new Error('useMotionPreference must be used inside <MotionPreferenceProvider>')
  return ctx
}
