import { useEffect, type RefObject } from 'react'
import { useMotionPreference } from './useMotionPreference'

/**
 * Moves an element vertically at `speed` × the page scroll (negative = towards the viewer).
 * Writes the transform directly (no React re-renders), only while the element is near the
 * viewport, and does nothing when animations are off.
 */
export function useParallax(ref: RefObject<HTMLElement | null>, speed: number) {
  const { animate } = useMotionPreference()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!animate) {
      el.style.transform = ''
      return
    }
    const state = { frame: 0, active: false }
    const update = () => {
      state.frame = 0
      const rect = el.parentElement?.getBoundingClientRect() ?? el.getBoundingClientRect()
      // Distance of the container's top from the top of the viewport, in px.
      el.style.transform = `translate3d(0, ${(-rect.top * speed).toFixed(1)}px, 0)`
    }
    const onScroll = () => {
      if (state.active && !state.frame) state.frame = requestAnimationFrame(update)
    }
    const observer = new IntersectionObserver(([entry]) => {
      state.active = entry.isIntersecting
      if (state.active) onScroll()
    })
    observer.observe(el.parentElement ?? el)
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      cancelAnimationFrame(state.frame)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      el.style.transform = ''
    }
  }, [ref, speed, animate])
}
