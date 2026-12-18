import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type RefObject } from 'react'
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  NormalBlending,
  PlaneGeometry,
  PMREMGenerator,
  Points,
  PointsMaterial,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { iconTexture, readThemeColors } from './textures'

export interface HeroCanvasProps {
  /** Animate (false = draw still frames only: reduced motion, paused, off-screen) */
  running: boolean
  dark: boolean
  /** Phone / small-screen layout: fewer, lighter objects */
  compact: boolean
  /** The portrait frame; the tokens orbit around it */
  anchorRef: RefObject<HTMLElement | null>
  /** The portrait's layout column: tokens never drift left of it (into the text) */
  boundsRef?: RefObject<HTMLElement | null>
  onReady?: () => void
}

const TOKENS = ['React.js', 'Next.js', 'TypeScript', 'NestJS', 'Figma', 'PostgreSQL', 'Tailwind CSS']
const TOKENS_COMPACT = ['React.js', 'Next.js', 'TypeScript', 'Figma', 'PostgreSQL']

/** Small deterministic random generator, so the particle field is the same on every render. */
function seededRandom(seed: number) {
  let state = seed
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296
    return state / 4294967296
  }
}

/** The portrait frame in world units, plus how far the tokens may orbit outside it on each side. */
interface Anchor {
  x: number
  y: number
  halfW: number
  halfH: number
  /** Token size (scales with the portrait, so phones get smaller tokens) */
  token: number
  padLeft: number
  padRight: number
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/**
 * A point at `u` (0…1, by distance) along a rounded rectangle, counter-clockwise from the bottom
 * edge, so tokens spaced evenly in `u` keep an even gap all the way round the portrait.
 */
function roundedRectPoint(u: number, left: number, right: number, top: number, bottom: number, radius: number) {
  const r = Math.max(0, Math.min(radius, (right - left) / 2, (top - bottom) / 2))
  const across = right - left - 2 * r
  const up = top - bottom - 2 * r
  const arc = (Math.PI * r) / 2
  let d = (((u % 1) + 1) % 1) * (2 * across + 2 * up + 4 * arc)
  const corner = (cx: number, cy: number, from: number): [number, number] => {
    const angle = from + d / (r || 1)
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r]
  }
  if (d < across) return [left + r + d, bottom]
  d -= across
  if (d < arc) return corner(right - r, bottom + r, -Math.PI / 2)
  d -= arc
  if (d < up) return [right, bottom + r + d]
  d -= up
  if (d < arc) return corner(right - r, top - r, 0)
  d -= arc
  if (d < across) return [right - r - d, top]
  d -= across
  if (d < arc) return corner(left + r, top - r, Math.PI / 2)
  d -= arc
  if (d < up) return [left, top - r - d]
  d -= up
  return corner(left + r, bottom + r, Math.PI)
}

/** Pointer position (-1…1) and scroll progress of the first screen, shared by the scene. */
function useWindowInput() {
  const input = useRef({ x: 0, y: 0, scroll: 0 })
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      input.current.x = (e.clientX / window.innerWidth) * 2 - 1
      input.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    const onScroll = () => {
      input.current.scroll = Math.min(1, window.scrollY / Math.max(1, window.innerHeight))
    }
    onScroll()
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
  return input
}

/** Soft studio reflections for the glass tokens (generated locally, no HDR download). */
function StudioEnvironment() {
  const gl = useThree((state) => state.gl)
  const env = useMemo(() => {
    const pmrem = new PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const texture = pmrem.fromScene(room, 0.04).texture
    room.dispose()
    pmrem.dispose()
    return texture
  }, [gl])
  useEffect(() => () => env.dispose(), [env])
  return <primitive object={env} attach="environment" />
}

function Scene({ running, dark, compact, anchorRef, boundsRef }: Omit<HeroCanvasProps, 'onReady'>) {
  const { gl, size, viewport, camera, invalidate } = useThree()
  const input = useWindowInput()
  const rig = useRef<Group>(null)
  const ring = useRef<Group>(null)
  const frame = useRef<Mesh>(null)
  const stars = useRef<Group>(null)
  const starPoints = useRef<Points>(null)
  const tokens = useRef<(Group | null)[]>([])
  const anchor = useRef<Anchor>({ x: viewport.width * 0.22, y: 0, halfW: 1.6, halfH: 2, token: 0.78, padLeft: 0.6, padRight: 0.6 })
  const elapsed = useRef(0)
  const appear = useRef(running ? 0 : 1)

  const names = compact ? TOKENS_COMPACT : TOKENS
  const colors = useMemo(() => readThemeColors(), [dark]) // eslint-disable-line react-hooks/exhaustive-deps

  // Geometry and materials are shared by every token.
  const geometry = useMemo(() => ({ box: new RoundedBoxGeometry(1, 1, 0.34, 4, 0.16), icon: new PlaneGeometry(0.6, 0.6) }), [])
  const glass = useMemo(
    () =>
      new MeshPhysicalMaterial({
        // Light theme: a blue tint, or clear glass would vanish against the white page.
        color: dark ? '#b9c8ff' : '#c4d4ff',
        roughness: dark ? 0.14 : 0.2,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        iridescence: 0.35,
        envMapIntensity: dark ? 1.1 : 1.15,
        // Real refraction on desktop; a lighter translucent look on phones.
        transmission: compact ? 0 : dark ? 0.92 : 0.6,
        thickness: 0.55,
        ior: 1.42,
        transparent: compact,
        opacity: compact ? (dark ? 0.45 : 0.8) : 1,
      }),
    [dark, compact],
  )
  const iconMaterials = useMemo(
    () =>
      names.map(
        (name) => new MeshBasicMaterial({ map: iconTexture(name, { dark }), transparent: true, toneMapped: false, depthWrite: false }),
      ),
    [names, dark],
  )

  // Background particles spread through depth.
  const starGeometry = useMemo(() => {
    const count = compact ? 260 : 700
    const random = seededRandom(7)
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (random() - 0.5) * 26
      positions[i * 3 + 1] = (random() - 0.5) * 16
      positions[i * 3 + 2] = -12 + random() * 13
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(positions, 3))
    return g
  }, [compact])
  const starMaterial = useMemo(
    () =>
      new PointsMaterial({
        color: dark ? colors.accent2 : colors.accent,
        size: compact ? 0.05 : 0.042,
        sizeAttenuation: true,
        transparent: true,
        opacity: dark ? 0.75 : 0.45,
        depthWrite: false,
        blending: dark ? AdditiveBlending : NormalBlending,
      }),
    [dark, compact, colors],
  )
  const wireframe = useMemo(
    () => ({
      geometry: new IcosahedronGeometry(1, 1),
      material: new MeshBasicMaterial({ color: colors.accent, wireframe: true, transparent: true, opacity: dark ? 0.16 : 0.2 }),
    }),
    [colors, dark],
  )

  useEffect(
    () => () => {
      geometry.box.dispose()
      geometry.icon.dispose()
    },
    [geometry],
  )
  useEffect(() => () => glass.dispose(), [glass])
  useEffect(() => () => starMaterial.dispose(), [starMaterial])
  useEffect(() => () => starGeometry.dispose(), [starGeometry])
  useEffect(() => () => iconMaterials.forEach((m) => m.dispose()), [iconMaterials])
  useEffect(
    () => () => {
      wireframe.geometry.dispose()
      wireframe.material.dispose()
    },
    [wireframe],
  )

  // Where the portrait is, in world units (it moves with the layout, so it's re-measured).
  const measure = () => {
    const el = anchorRef.current
    if (!el) return
    const canvasRect = gl.domElement.getBoundingClientRect()
    const rect = el.getBoundingClientRect()
    if (!canvasRect.width || !rect.width) return
    const scaleX = viewport.width / canvasRect.width
    const scaleY = viewport.height / canvasRect.height
    const toX = (px: number) => (px - canvasRect.left - canvasRect.width / 2) * scaleX
    const halfW = (rect.width / 2) * scaleX
    const token = Math.min(0.8, halfW * (compact ? 0.42 : 0.5))
    // Half a token, allowing for perspective when it swings towards the camera.
    const reach = token * 0.58
    const ideal = token * 0.8
    // Never into the text column (the portrait column plus a little of the grid gap), never off the canvas.
    const bounds = boundsRef?.current?.getBoundingClientRect()
    const limitLeft = Math.max(bounds ? toX(bounds.left) - 0.2 : -Infinity, -viewport.width / 2 + 0.08)
    const limitRight = viewport.width / 2 - 0.08
    anchor.current = {
      x: toX(rect.left + rect.width / 2),
      y: -(rect.top + rect.height / 2 - canvasRect.top - canvasRect.height / 2) * scaleY,
      halfW,
      halfH: (rect.height / 2) * scaleY,
      token,
      padLeft: clamp(toX(rect.left) - limitLeft - reach, -token * 0.2, ideal),
      padRight: clamp(limitRight - toX(rect.right) - reach, -token * 0.2, ideal),
    }
  }
  useEffect(() => {
    measure()
    invalidate()
  }, [size.width, size.height, viewport.width]) // eslint-disable-line react-hooks/exhaustive-deps

  useFrame((_, delta) => {
    const dt = running ? Math.min(delta, 0.05) : 0
    elapsed.current += dt
    if (Math.round(elapsed.current * 60) % 30 === 0) measure()
    const t = elapsed.current
    const { x: px, y: py, scroll } = input.current
    const a = anchor.current

    // Fade and grow in when the scene first appears.
    appear.current = running ? Math.min(1, appear.current + dt * 0.9) : 1
    const grow = 1 - Math.pow(1 - appear.current, 3)

    if (rig.current) {
      rig.current.position.set(a.x, a.y + scroll * 1.2, 0)
      const targetY = running ? px * 0.32 : 0
      const targetX = running ? py * 0.22 + scroll * 0.5 : 0
      rig.current.rotation.y += (targetY - rig.current.rotation.y) * Math.min(1, dt * 3)
      rig.current.rotation.x += (targetX - rig.current.rotation.x) * Math.min(1, dt * 3)
      rig.current.scale.setScalar(0.85 + 0.15 * grow)
    }

    // Tokens travel slowly round the portrait at a steady distance from its edges. The path is
    // lopsided when needed: tighter on a side with little room, lower at the bottom so the
    // tokens clear the caption card.
    const left = -a.halfW - a.padLeft
    const right = a.halfW + a.padRight
    const top = a.halfH + a.token * 0.62
    const bottom = -a.halfH - a.token * 1.05
    tokens.current.forEach((token, i) => {
      if (!token) return
      const u = i / names.length + 0.06 + t * 0.009
      const [x, y] = roundedRectPoint(u, left, right, top, bottom, a.token * 1.2)
      token.position.set(
        x,
        y + Math.sin(t * 1.1 + i * 1.7) * a.token * 0.1,
        Math.sin(u * Math.PI * 4 + i) * a.token * (compact ? 0.6 : 1.1),
      )
      token.rotation.set(Math.sin(t * 0.7 + i) * 0.22, Math.sin(t * 0.5 + i * 2) * 0.38 - px * 0.2, Math.sin(t * 0.4 + i) * 0.08)
      token.scale.setScalar(a.token * grow)
    })

    if (ring.current) ring.current.rotation.z = t * 0.03

    if (frame.current) {
      // It sits deeper than the rig, so offset it to line up with the portrait on screen.
      const depth = 2.6
      const parallax = depth / camera.position.z
      frame.current.position.set(a.x * parallax, (a.y + scroll * 1.2) * parallax, -depth)
      frame.current.scale.setScalar(Math.max(a.halfW, a.halfH) * 1.32 * grow)
      frame.current.rotation.set(t * 0.05, t * 0.08, 0)
    }

    if (stars.current) {
      stars.current.rotation.y = t * 0.012 + px * 0.06
      stars.current.rotation.x = py * 0.04
      stars.current.position.y = scroll * 1.5
      const material = starPoints.current?.material
      if (material instanceof PointsMaterial) material.opacity = (dark ? 0.75 : 0.45) * appear.current
    }
  })

  return (
    <>
      <StudioEnvironment />
      <ambientLight intensity={dark ? 0.5 : 0.9} />
      <directionalLight position={[4, 6, 6]} intensity={dark ? 1.4 : 1.8} />

      <group ref={stars}>
        <points ref={starPoints} geometry={starGeometry} material={starMaterial} />
      </group>

      <group ref={rig}>
        <pointLight position={[0, 0, 3]} intensity={dark ? 18 : 10} distance={12} color={colors.accent} />
        {/* Holographic frame behind the portrait */}
        <mesh ref={frame} geometry={wireframe.geometry} material={wireframe.material} />
        <group ref={ring}>
          {names.map((name, i) => (
            <group
              key={name}
              ref={(el) => {
                tokens.current[i] = el
              }}
            >
              <mesh geometry={geometry.box} material={glass} />
              <mesh geometry={geometry.icon} material={iconMaterials[i]} position={[0, 0, 0.18]} />
            </group>
          ))}
        </group>
      </group>
    </>
  )
}

/**
 * The hero's 3D layer: glass technology tokens orbiting the portrait, a holographic wireframe
 * behind it and a field of particles. It follows the mouse and the scroll position.
 * Loaded lazily (see Hero3D) and purely decorative.
 */
export default function HeroCanvas({ onReady, ...props }: HeroCanvasProps) {
  return (
    <Canvas
      aria-hidden
      frameloop={props.running ? 'always' : 'demand'}
      dpr={props.compact ? [1, 1.25] : [1, 1.5]}
      camera={{ position: [0, 0, 10], fov: 40, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={() => onReady?.()}
      style={{ pointerEvents: 'none' }}
    >
      <Scene {...props} />
    </Canvas>
  )
}
