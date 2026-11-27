import { useEffect, useRef, useState } from 'react'
import { useMotionPreference } from '@/hooks/useMotionPreference'

const FINE_POINTER = '(hover: hover) and (pointer: fine)'

/**
 * Soft light that follows the mouse behind the page content (desktop only).
 * The native cursor is untouched. Eases towards the pointer and stops when idle.
 */
export function CursorGlow() {
  const { animate } = useMotionPreference()
  const [enabled, setEnabled] = useState(() => window.matchMedia(FINE_POINTER).matches)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mq = window.matchMedia(FINE_POINTER)
    const onChange = () => setEnabled(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || !enabled || !animate) return
    const s = { x: -999, y: -999, tx: -999, ty: -999, frame: 0 }
    const step = () => {
      s.x += (s.tx - s.x) * 0.18
      s.y += (s.ty - s.y) * 0.18
      el.style.transform = `translate3d(${s.x - 250}px, ${s.y - 250}px, 0)`
      s.frame = Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) > 0.5 ? requestAnimationFrame(step) : 0
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      if (s.x < -900) {
        s.x = e.clientX
        s.y = e.clientY
      }
      s.tx = e.clientX
      s.ty = e.clientY
      el.style.opacity = '1'
      if (!s.frame) s.frame = requestAnimationFrame(step)
    }
    const onLeave = () => {
      el.style.opacity = '0'
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(s.frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      el.style.opacity = '0'
    }
  }, [enabled, animate])

  if (!enabled || !animate) return null
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 -z-10 size-[500px] rounded-full opacity-0 transition-opacity duration-500"
      style={{ background: 'radial-gradient(circle, color-mix(in oklab, var(--accent) 13%, transparent), transparent 65%)' }}
    />
  )
}
