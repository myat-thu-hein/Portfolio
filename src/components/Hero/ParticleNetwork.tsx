import { useEffect, useRef, useState, type RefObject } from 'react'
import { useInViewport } from '@/hooks/useInViewport'
import { useMotionPreference } from '@/hooks/useMotionPreference'
import { usePageVisible } from '@/hooks/usePageVisible'
import { useTheme } from '@/hooks/useTheme'

export interface PointerState {
  x: number
  y: number
  active: boolean
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
}

const LINK_DISTANCE = 120
const POINTER_DISTANCE = 170

function hexToRgb(hex: string): string {
  const value = hex.trim().replace('#', '')
  const n = parseInt(value.length === 3 ? value.replace(/./g, (c) => c + c) : value, 16)
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`
}

/**
 * Subtle connected-particle field (canvas 2D — no library). Particles drift slowly and
 * link to nearby particles and the pointer. Animates at ~30 fps only while visible, on
 * mouse/trackpad devices, with animations on; otherwise it draws one still frame.
 */
export function ParticleNetwork({ pointer }: { pointer: RefObject<PointerState> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // Kept across effect re-runs so pausing/resuming or a theme change doesn't reshuffle the field.
  const field = useRef<{ particles: Particle[]; width: number; height: number }>({ particles: [], width: 0, height: 0 })
  const { animate } = useMotionPreference()
  const { theme } = useTheme()
  const inView = useInViewport(canvasRef, '100px')
  const pageVisible = usePageVisible()
  // Touch devices get a still field: saves battery, and there is no pointer to follow.
  const [touch] = useState(() => window.matchMedia('(pointer: coarse)').matches)
  const running = animate && inView && pageVisible && !touch

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const styles = getComputedStyle(document.documentElement)
    const dot = hexToRgb(styles.getPropertyValue('--accent-2'))
    const line = hexToRgb(styles.getPropertyValue('--accent'))
    const strength = theme === 'dark' ? 1 : 0.75
    const coarse = window.matchMedia('(pointer: coarse)').matches

    // Mutable animation state lives in one object (read and written by the loop below).
    const st = { ...field.current, frame: 0, last: performance.now() }

    const seed = () => {
      const count = Math.max(16, Math.min(coarse ? 26 : 64, Math.round((st.width * st.height) / 18000)))
      st.particles = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2
        const speed = 0.08 + Math.random() * 0.17
        return { x: Math.random() * st.width, y: Math.random() * st.height, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, r: 0.8 + Math.random() * 1.1 }
      })
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const resized = Math.abs(rect.width - st.width) > 40 || Math.abs(rect.height - st.height) > 40
      st.width = rect.width
      st.height = rect.height
      canvas.width = Math.round(st.width * dpr)
      canvas.height = Math.round(st.height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (resized || st.particles.length === 0) seed()
      field.current = { particles: st.particles, width: st.width, height: st.height }
      draw(0)
    }

    // Lines are grouped into a few opacity levels so each level is one path + one stroke
    // (instead of one stroke per line), which keeps the canvas cheap to draw.
    const LEVELS = 4
    const linkPaths = Array.from({ length: LEVELS }, () => [] as number[])
    const pointerPaths = Array.from({ length: LEVELS }, () => [] as number[])

    function strokeBuckets(buckets: number[][], rgb: string, maxAlpha: number) {
      buckets.forEach((coords, level) => {
        if (coords.length === 0) return
        ctx!.strokeStyle = `rgba(${rgb}, ${(((level + 1) / LEVELS) * maxAlpha * strength).toFixed(3)})`
        ctx!.beginPath()
        for (let k = 0; k < coords.length; k += 4) {
          ctx!.moveTo(coords[k], coords[k + 1])
          ctx!.lineTo(coords[k + 2], coords[k + 3])
        }
        ctx!.stroke()
        coords.length = 0
      })
    }

    function draw(dt: number) {
      ctx!.clearRect(0, 0, st.width, st.height)
      const p = pointer.current
      const particles = st.particles
      for (const a of particles) {
        a.x += a.vx * dt
        a.y += a.vy * dt
        if (a.x < -10) a.x = st.width + 10
        else if (a.x > st.width + 10) a.x = -10
        if (a.y < -10) a.y = st.height + 10
        else if (a.y > st.height + 10) a.y = -10
      }
      const linkSq = LINK_DISTANCE * LINK_DISTANCE
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < linkSq) {
            const level = Math.min(LEVELS - 1, Math.floor((1 - Math.sqrt(d2) / LINK_DISTANCE) * LEVELS))
            linkPaths[level].push(a.x, a.y, b.x, b.y)
          }
        }
        if (p?.active) {
          const d = Math.hypot(a.x - p.x, a.y - p.y)
          if (d < POINTER_DISTANCE) {
            const level = Math.min(LEVELS - 1, Math.floor((1 - d / POINTER_DISTANCE) * LEVELS))
            pointerPaths[level].push(a.x, a.y, p.x, p.y)
          }
        }
      }
      ctx!.lineWidth = 1
      strokeBuckets(linkPaths, line, 0.28)
      strokeBuckets(pointerPaths, dot, 0.45)
      // All dots in one path.
      ctx!.fillStyle = `rgba(${dot}, ${0.55 * strength})`
      ctx!.beginPath()
      for (const a of particles) {
        ctx!.moveTo(a.x + a.r, a.y)
        ctx!.arc(a.x, a.y, a.r, 0, Math.PI * 2)
      }
      ctx!.fill()
    }

    // ~30 fps is plenty for a slow drift and halves the work.
    const FRAME_MS = 1000 / 30
    const loop = (now: number) => {
      st.frame = requestAnimationFrame(loop)
      const elapsed = now - st.last
      if (elapsed < FRAME_MS - 2) return
      // Normalise to 60 fps steps so the speed is the same everywhere; clamp after tab switches.
      draw(Math.min(4, elapsed / 16.67))
      st.last = now
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()
    if (running) st.frame = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(st.frame)
      observer.disconnect()
    }
  }, [running, theme, pointer])

  return <canvas ref={canvasRef} aria-hidden className="mask-fade-radial absolute inset-0 size-full" />
}
