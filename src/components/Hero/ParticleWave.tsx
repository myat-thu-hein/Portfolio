import { useEffect, useRef } from 'react'
import { useInViewport } from '@/hooks/useInViewport'
import { useMotionPreference } from '@/hooks/useMotionPreference'
import { usePageVisible } from '@/hooks/usePageVisible'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/utils/cn'

/*
 * A calm field of dots rolling like a slow wave, drawn with plain WebGL (no 3D library).
 * One draw call of a few thousand points; the motion is computed in the vertex shader.
 * - Decorative: aria-hidden, never receives pointer events.
 * - Stops drawing when off screen, when the tab is hidden, or when motion is paused /
 *   reduced (a single still frame is drawn instead).
 * - Without WebGL nothing is drawn and the hero simply shows its background glows.
 */

const VERTEX = /* glsl */ `
attribute vec2 a_grid;          // x: -1..1 across, y: 0 (near) .. 1 (far)
uniform float u_time;
uniform float u_aspect;
uniform float u_size;
uniform vec3 u_pointer;         // x (-1..1), y (0..1 depth), strength
varying float v_alpha;
varying float v_mix;

void main() {
  float z = mix(1.0, 7.5, a_grid.y * a_grid.y);
  float xw = a_grid.x * (1.25 + 0.95 * z) * max(u_aspect, 1.0);
  float t = u_time;

  float y = sin(xw * 0.55 + t * 0.55) * 0.20
          + sin(xw * 0.9 - z * 0.8 + t * 0.8) * 0.12
          + cos(z * 1.3 - t * 0.45) * 0.14;

  vec2 screen = vec2(xw / z / max(u_aspect, 1.0), 0.0);
  float d = distance(vec2(screen.x, a_grid.y), u_pointer.xy);
  y += u_pointer.z * 0.35 * exp(-d * d * 9.0);

  screen.y = (y - 1.85) / z + 0.82;
  gl_Position = vec4(screen, 0.0, 1.0);

  gl_PointSize = max(u_size * 3.2 / z, u_size * 0.9);

  float far = 1.0 - smoothstep(0.55, 1.0, a_grid.y);
  float sides = 1.0 - smoothstep(0.75, 1.05, abs(screen.x));
  v_alpha = far * sides * (0.35 + 0.65 * smoothstep(-0.4, 0.4, y));
  v_mix = clamp(screen.x * 0.5 + 0.5 + y * 0.6, 0.0, 1.0);
}
`

const FRAGMENT = /* glsl */ `
precision mediump float;
uniform vec3 u_colorA;
uniform vec3 u_colorB;
uniform float u_opacity;
varying float v_alpha;
varying float v_mix;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.1, d) * v_alpha * u_opacity;
  vec3 color = mix(u_colorA, u_colorB, v_mix);
  gl_FragColor = vec4(color * a, a);
}
`

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

/** "#7c6cff" / "rgb(124 108 255)" → [r, g, b] in 0..1 */
function parseColor(value: string, fallback: [number, number, number]): [number, number, number] {
  const v = value.trim()
  const hex = /^#([0-9a-f]{6})$/i.exec(v)
  if (hex) {
    const n = parseInt(hex[1], 16)
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
  }
  const rgb = /rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(v)
  if (rgb) return [Number(rgb[1]) / 255, Number(rgb[2]) / 255, Number(rgb[3]) / 255]
  return fallback
}

interface Scene {
  draw: (time: number) => void
  setColors: (a: [number, number, number], b: [number, number, number], opacity: number) => void
  setPointer: (x: number, y: number, strength: number) => void
  resize: () => void
  dispose: () => void
}

function createScene(canvas: HTMLCanvasElement): Scene | null {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' })
  if (!gl) return null

  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX)
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT)
  const program = gl.createProgram()
  if (!vs || !fs || !program) return null
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  // Fewer points on narrow screens
  const narrow = canvas.clientWidth < 640
  const cols = narrow ? 70 : 120
  const rows = narrow ? 34 : 44
  const grid = new Float32Array(cols * rows * 2)
  let i = 0
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      grid[i++] = (c / (cols - 1)) * 2 - 1
      grid[i++] = r / (rows - 1)
    }
  }
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, grid, gl.STATIC_DRAW)
  const aGrid = gl.getAttribLocation(program, 'a_grid')
  gl.enableVertexAttribArray(aGrid)
  gl.vertexAttribPointer(aGrid, 2, gl.FLOAT, false, 0, 0)

  const u = (name: string) => gl.getUniformLocation(program, name)
  const uTime = u('u_time')
  const uAspect = u('u_aspect')
  const uSize = u('u_size')
  const uPointer = u('u_pointer')
  const uColorA = u('u_colorA')
  const uColorB = u('u_colorB')
  const uOpacity = u('u_opacity')

  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  gl.clearColor(0, 0, 0, 0)

  let dpr = 1
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.75)
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr))
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr))
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
    gl.viewport(0, 0, w, h)
    gl.uniform1f(uAspect, w / h / 2.2)
    gl.uniform1f(uSize, dpr * (narrow ? 1.25 : 1.5))
  }
  resize()

  return {
    draw(time) {
      if (gl.isContextLost()) return
      gl.uniform1f(uTime, time)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.POINTS, 0, cols * rows)
    },
    setColors(a, b, opacity) {
      gl.uniform3fv(uColorA, a)
      gl.uniform3fv(uColorB, b)
      gl.uniform1f(uOpacity, opacity)
    },
    setPointer(x, y, strength) {
      gl.uniform3f(uPointer, x, y, strength)
    },
    resize,
    dispose() {
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    },
  }
}

export function ParticleWave({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<Scene | null>(null)
  const timeRef = useRef(0)
  const { animate } = useMotionPreference()
  const { theme } = useTheme()
  const visible = usePageVisible()
  const inView = useInViewport(canvasRef, '120px')
  const running = animate && visible && inView

  // Create the scene once
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const scene = createScene(canvas)
    if (!scene) return
    sceneRef.current = scene
    canvas.dataset.state = 'ready'

    const observer = new ResizeObserver(() => {
      scene.resize()
      scene.draw(timeRef.current)
    })
    observer.observe(canvas)
    return () => {
      observer.disconnect()
      scene.dispose()
      sceneRef.current = null
    }
  }, [])

  // Colours follow the theme tokens
  useEffect(() => {
    const scene = sceneRef.current
    if (!scene) return
    const styles = getComputedStyle(document.documentElement)
    const a = parseColor(styles.getPropertyValue('--accent'), [0.49, 0.42, 1])
    const b = parseColor(styles.getPropertyValue('--accent-2'), [0.13, 0.83, 0.93])
    scene.setColors(a, b, theme === 'dark' ? 0.9 : 0.75)
    scene.draw(timeRef.current)
  }, [theme])

  // Animation loop (or one still frame)
  useEffect(() => {
    const scene = sceneRef.current
    const canvas = canvasRef.current
    if (!scene || !canvas) return
    if (!running) {
      scene.setPointer(0, 0.2, 0)
      scene.draw(timeRef.current)
      return
    }

    // Mouse makes a soft swell in the dots under it (desktop pointers only)
    const hero = canvas.closest('section') ?? canvas
    const target = { x: 0, y: 0.2, s: 0 }
    const current = { x: 0, y: 0.2, s: 0 }
    const onMove = (e: Event) => {
      const ev = e as PointerEvent
      if (ev.pointerType !== 'mouse') return
      const rect = canvas.getBoundingClientRect()
      target.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1
      const rel = (ev.clientY - rect.top) / rect.height
      target.y = Math.min(1, Math.max(0, 1 - rel))
      target.s = rel > -0.4 ? 1 : 0
    }
    const onLeave = () => {
      target.s = 0
    }
    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)

    const raf = { id: 0 }
    const clock = { last: performance.now() }
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - clock.last) / 1000)
      clock.last = now
      timeRef.current += dt
      current.x += (target.x - current.x) * 0.06
      current.y += (target.y - current.y) * 0.06
      current.s += (target.s - current.s) * 0.04
      scene.setPointer(current.x, current.y, current.s)
      scene.draw(timeRef.current)
      raf.id = requestAnimationFrame(tick)
    }
    raf.id = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf.id)
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
    }
  }, [running])

  return <canvas ref={canvasRef} aria-hidden className={cn('pointer-events-none block', className)} />
}
