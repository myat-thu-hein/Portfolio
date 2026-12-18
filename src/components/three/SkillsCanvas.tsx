import { Canvas, invalidate, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { Group, IcosahedronGeometry, MeshBasicMaterial, PerspectiveCamera, Sprite, SpriteMaterial, TorusGeometry, Vector3 } from 'three'
import { iconTexture, readThemeColors } from './textures'

export interface SkillsCanvasProps {
  /** Technology names (only those with a brand icon are shown) */
  skills: string[]
  running: boolean
  dark: boolean
  compact: boolean
  onReady?: () => void
}

/** Points spread evenly over a sphere (Fibonacci lattice). */
function spherePoints(count: number, radius: number): Vector3[] {
  const golden = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    return new Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius)
  })
}

/** Pointer-drag state and the momentum it leaves behind (shared by the DOM handlers and the frame loop). */
class DragTracker {
  active = false
  private lastX = 0
  private lastY = 0
  vx = 0
  vy = 0
  start(x: number, y: number) {
    this.active = true
    this.lastX = x
    this.lastY = y
    this.vx = 0
    this.vy = 0
  }
  move(x: number, y: number) {
    this.vx = (x - this.lastX) * 0.005
    this.vy = (y - this.lastY) * 0.005
    this.lastX = x
    this.lastY = y
  }
  end() {
    this.active = false
  }
  /** Momentum for this frame (it fades out) */
  coast() {
    const v = { x: this.vx, y: this.vy }
    this.vx *= 0.94
    this.vy *= 0.94
    return v
  }
}

interface SphereProps extends Omit<SkillsCanvasProps, 'onReady'> {
  drag: DragTracker
  /** Hands the globe to the drag handlers outside the canvas */
  onGlobe: (globe: Group | null) => void
}

function Sphere({ skills, running, dark, compact, drag, onGlobe }: SphereProps) {
  const globe = useRef<Group>(null)
  const core = useRef<Group>(null)
  const sprites = useRef<(Sprite | null)[]>([])
  const [hovered, setHovered] = useState(-1)
  const radius = 2.2
  const spriteSize = compact ? 0.68 : 0.72
  const colors = useMemo(() => readThemeColors(), [dark]) // eslint-disable-line react-hooks/exhaustive-deps

  const items = useMemo(() => {
    const withIcons = skills.filter((name) => iconTexture(name, { dark, withLabel: true }))
    const points = spherePoints(withIcons.length, radius)
    return withIcons.map((name, i) => ({
      name,
      position: points[i],
      material: new SpriteMaterial({ map: iconTexture(name, { dark, withLabel: true }), transparent: true, depthWrite: false }),
    }))
  }, [skills, dark, radius])
  useEffect(() => () => items.forEach((item) => item.material.dispose()), [items])

  const coreParts = useMemo(
    () => ({
      ico: new IcosahedronGeometry(0.55, 1),
      torus: new TorusGeometry(radius * 0.62, 0.008, 6, 120),
      icoMat: new MeshBasicMaterial({ color: colors.accent, wireframe: true, transparent: true, opacity: dark ? 0.55 : 0.6 }),
      ringMat: new MeshBasicMaterial({ color: colors.accent2, transparent: true, opacity: dark ? 0.45 : 0.55 }),
    }),
    [colors, dark, radius],
  )
  useEffect(
    () => () => {
      Object.values(coreParts).forEach((part) => part.dispose())
    },
    [coreParts],
  )

  const world = useMemo(() => new Vector3(), [])

  useFrame(({ camera, size }, delta) => {
    // Move the camera back just far enough for the whole sphere (and its front icons) to fit the
    // box, whatever its shape; a little extra room at the bottom keeps the hint clear.
    if (camera instanceof PerspectiveCamera && size.height > 0) {
      const tanV = Math.tan((camera.fov * Math.PI) / 360)
      const tan = Math.min(tanV * 0.88, tanV * (size.width / size.height) * 0.94)
      const extent = radius + spriteSize * 0.75
      const distance = Math.hypot(extent / tan, radius)
      if (Math.abs(camera.position.z - distance) > 0.001) camera.position.z = distance
    }

    const dt = Math.min(delta, 0.05)
    const g = globe.current
    if (!g) return
    // While dragging, the pointer handler turns the globe directly.
    if (!drag.active && running) {
      // Gentle auto-rotation plus the remaining momentum of a drag.
      const momentum = drag.coast()
      g.rotation.y += dt * 0.18 + momentum.x
      g.rotation.x += momentum.y
      g.rotation.x += (0.18 - g.rotation.x) * dt * 0.6
    }
    g.rotation.x = Math.max(-0.9, Math.min(0.9, g.rotation.x))

    // Items at the back are smaller and fainter, which reads as depth.
    sprites.current.forEach((sprite, i) => {
      if (!sprite) return
      sprite.getWorldPosition(world)
      const depth = (world.z + radius) / (radius * 2) // 0 = back, 1 = front
      const base = spriteSize * (0.7 + depth * 0.4) * (hovered === i ? 1.22 : 1)
      sprite.scale.set(base, base * (300 / 256), 1)
      ;(sprite.material as SpriteMaterial).opacity = 0.12 + depth * depth * 0.88
    })

    if (core.current && running) {
      core.current.rotation.y += dt * 0.4
      core.current.rotation.z += dt * 0.15
    }
  })

  useEffect(() => {
    invalidate()
  }, [hovered])

  return (
    <>
      <group ref={core}>
        <mesh geometry={coreParts.ico} material={coreParts.icoMat} />
        <mesh geometry={coreParts.torus} material={coreParts.ringMat} rotation={[Math.PI / 2.4, 0, 0]} />
        <mesh geometry={coreParts.torus} material={coreParts.ringMat} rotation={[Math.PI / 1.7, Math.PI / 3, 0]} scale={1.18} />
      </group>
      <group
        ref={(el) => {
          globe.current = el
          onGlobe(el)
        }}
        rotation={[0.18, 0, 0]}
      >
        {items.map((item, i) => (
          <sprite
            key={item.name}
            ref={(el) => {
              sprites.current[i] = el
            }}
            position={item.position}
            material={item.material}
            onPointerOver={() => setHovered(i)}
            onPointerOut={() => setHovered((h) => (h === i ? -1 : h))}
          />
        ))}
      </group>
    </>
  )
}

/**
 * Interactive 3D sphere of the technologies from the Skills data. Drag (mouse or touch) to spin
 * it; it keeps turning slowly on its own. Decorative: the skill cards beside it list the same
 * technologies as text. Loaded lazily (see Skills3D).
 */
export default function SkillsCanvas({ onReady, ...props }: SkillsCanvasProps) {
  const [drag] = useState(() => new DragTracker())
  const globe = useRef<Group>(null)

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    drag.start(e.clientX, e.clientY)
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.active) return
    drag.move(e.clientX, e.clientY)
    const g = globe.current
    if (g) {
      g.rotation.y += drag.vx
      g.rotation.x = Math.max(-0.9, Math.min(0.9, g.rotation.x + drag.vy))
      invalidate()
    }
  }
  const onPointerUp = () => drag.end()

  return (
    <div
      className="size-full cursor-grab touch-pan-y active:cursor-grabbing"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <Canvas
        aria-hidden
        frameloop={props.running ? 'always' : 'demand'}
        dpr={props.compact ? [1, 1.5] : [1, 1.75]}
        camera={{ position: [0, 0, 9], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={() => onReady?.()}
      >
        <Sphere
          {...props}
          drag={drag}
          onGlobe={(el) => {
            globe.current = el
          }}
        />
      </Canvas>
    </div>
  )
}
