import { useEffect, type RefObject } from 'react'
import { useMotionPreference } from './useMotionPreference'

/**
 * Writes `--progress` (0 → 1) on the element as the viewport's reading line (60% down the
 * screen) travels through it. CSS uses it for scroll-linked effects (e.g. the timeline rail).
 * With animations off the value is fixed at 1 so everything shows in its final state.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>) {
  const { animate } = useMotionPreference()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!animate) {
      el.style.setProperty('--progress', '1')
      return
    }
    const state = { frame: 0, active: false }
    const update = () => {
      state.frame = 0
      const rect = el.getBoundingClientRect()
      const line = window.innerHeight * 0.6
      const progress = Math.min(1, Math.max(0, (line - rect.top) / Math.max(1, rect.height)))
      el.style.setProperty('--progress', progress.toFixed(3))
    }
    const onScroll = () => {
      if (state.active && !state.frame) state.frame = requestAnimationFrame(update)
    }
    const observer = new IntersectionObserver(([entry]) => {
      state.active = entry.isIntersecting
      update()
    })
    observer.observe(el)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      cancelAnimationFrame(state.frame)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ref, animate])
}
