import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { useInViewport } from '@/hooks/useInViewport'
import { useMotionPreference } from '@/hooks/useMotionPreference'
import { useScenes3D } from '@/hooks/useScenes3D'
import { usePageVisible } from '@/hooks/usePageVisible'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/utils/cn'
import { preloadWhenIdle } from '@/utils/preload'

// The 3D scenes (three.js + React Three Fiber) live in their own chunks and download only when needed.
const HeroCanvas = lazy(() => import('./HeroCanvas'))
const SkillsCanvas = lazy(() => import('./SkillsCanvas'))

/** If a 3D scene fails (lost context, driver bug…), the page simply continues without it. */
class SceneBoundary extends Component<{ children: ReactNode; onError?: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError?.()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function useCompactLayout() {
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 767px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const onChange = () => setCompact(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return compact
}

/** Shared logic: load once near the viewport, animate only while visible and allowed to move. */
function useSceneState(ref: RefObject<HTMLElement | null>, loadWhenIdle: boolean) {
  const { animate } = useMotionPreference()
  const { theme } = useTheme()
  const pageVisible = usePageVisible()
  const near = useInViewport(ref, '300px')
  const visible = useInViewport(ref, '0px')
  const compact = useCompactLayout()
  const supported = useScenes3D()
  // Once loading starts it stays loaded (scrolling away only pauses the scene).
  const [idle, setIdle] = useState(false)
  const [seen, setSeen] = useState(false)
  if (near && !seen) setSeen(true)

  useEffect(() => {
    if (supported && loadWhenIdle) preloadWhenIdle(() => setIdle(true))
  }, [supported, loadWhenIdle])

  const load = supported && (loadWhenIdle ? idle : seen)
  return { load, running: animate && visible && pageVisible, dark: theme === 'dark', compact }
}

interface Hero3DProps {
  /** The portrait frame the tokens orbit around */
  anchorRef: RefObject<HTMLElement | null>
  /** The portrait's layout column (keeps the tokens out of the text) */
  boundsRef?: RefObject<HTMLElement | null>
  /** Called once the 3D layer is on screen (the hero then hides its 2D fallback icons) */
  onReady?: () => void
  className?: string
}

/** Hero 3D layer. Loads after the page has settled so it never delays the first paint. */
export function Hero3D({ anchorRef, boundsRef, onReady, className }: Hero3DProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { load, running, dark, compact } = useSceneState(ref, true)
  const [ready, setReady] = useState(false)

  return (
    <div ref={ref} aria-hidden className={cn('transition-opacity duration-1000', ready ? 'opacity-100' : 'opacity-0', className)}>
      {load && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <HeroCanvas
              running={running}
              dark={dark}
              compact={compact}
              anchorRef={anchorRef}
              boundsRef={boundsRef}
              onReady={() => {
                setReady(true)
                onReady?.()
              }}
            />
          </Suspense>
        </SceneBoundary>
      )}
    </div>
  )
}

interface Skills3DProps {
  skills: string[]
  hint: string
  className?: string
}

/** Interactive 3D skill sphere. Loads when the Skills section comes near the screen. */
export function Skills3D({ skills, hint, className }: Skills3DProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { load, running, dark, compact } = useSceneState(ref, false)
  const [ready, setReady] = useState(false)

  return (
    <div ref={ref} aria-hidden className={cn('relative', className)}>
      <div className={cn('absolute inset-0 transition-opacity duration-700', ready ? 'opacity-100' : 'opacity-0')}>
        {load && (
          <SceneBoundary>
            <Suspense fallback={null}>
              <SkillsCanvas skills={skills} running={running} dark={dark} compact={compact} onReady={() => setReady(true)} />
            </Suspense>
          </SceneBoundary>
        )}
      </div>
      {ready && (
        <p className="pointer-events-none absolute inset-x-0 bottom-2 text-center font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-fg-subtle">
          {hint}
        </p>
      )}
    </div>
  )
}
