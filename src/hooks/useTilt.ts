import { useCallback, useRef, type PointerEvent } from 'react'
import { useMotionPreference } from './useMotionPreference'

const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

/**
 * Pointer handlers for a subtle 3D tilt (`tilt-card` utility reads --rx / --ry) and a
 * cursor-following glow (--mx / --my, used by `border-glow` / `spotlight`).
 * Tilt only on mouse/trackpad and when animations are on; glow tracking always.
 */
export function useTilt<T extends HTMLElement>(maxDegrees = 4.5) {
  const { animate } = useMotionPreference()
  const frame = useRef(0)

  const onPointerMove = useCallback(
    (e: PointerEvent<T>) => {
      const el = e.currentTarget
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      cancelAnimationFrame(frame.current)
      frame.current = requestAnimationFrame(() => {
        el.style.setProperty('--mx', `${x}px`)
        el.style.setProperty('--my', `${y}px`)
        if (!animate || e.pointerType !== 'mouse' || !finePointer()) return
        el.style.setProperty('--rx', `${((0.5 - y / rect.height) * 2 * maxDegrees).toFixed(2)}deg`)
        el.style.setProperty('--ry', `${((x / rect.width - 0.5) * 2 * maxDegrees).toFixed(2)}deg`)
      })
    },
    [animate, maxDegrees],
  )

  const onPointerLeave = useCallback((e: PointerEvent<T>) => {
    cancelAnimationFrame(frame.current)
    e.currentTarget.style.setProperty('--rx', '0deg')
    e.currentTarget.style.setProperty('--ry', '0deg')
  }, [])

  return { onPointerMove, onPointerLeave }
}
