import { useRef, type RefObject } from 'react'
import { useParallax } from '@/hooks/useParallax'
import { ParticleNetwork, type PointerState } from './ParticleNetwork'

/**
 * Hero backdrop: fine grid, a brighter grid "lit" around the pointer (CSS vars --hx/--hy
 * set by the hero), two drifting colour fields with gentle parallax, and the particle network.
 */
export function HeroBackground({ pointer }: { pointer: RefObject<PointerState> }) {
  const glows = useRef<HTMLDivElement>(null)
  const grid = useRef<HTMLDivElement>(null)
  useParallax(glows, 0.25)
  useParallax(grid, 0.1)

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div ref={grid} className="absolute inset-0">
        <div className="bg-grid mask-fade-radial absolute inset-0" />
        {/* Same grid, brighter, revealed only around the pointer */}
        <div
          className="bg-grid absolute inset-0 opacity-0 transition-opacity duration-500 [--grid-line:color-mix(in_oklab,var(--accent)_38%,transparent)] group-data-[pointer=on]/hero:opacity-100"
          style={{
            maskImage: 'radial-gradient(260px circle at var(--hx, 50%) var(--hy, 40%), #000, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(260px circle at var(--hx, 50%) var(--hy, 40%), #000, transparent 75%)',
          }}
        />
      </div>
      <div ref={glows} className="absolute inset-0">
        <div className="animate-drift absolute -left-40 -top-48 size-[38rem] rounded-full bg-accent/15 blur-[110px] dark:bg-accent/20" />
        <div
          className="animate-drift absolute -right-40 top-24 size-[32rem] rounded-full bg-accent-2/10 blur-[120px] dark:bg-accent-2/15"
          style={{ animationDelay: '-9s', animationDirection: 'alternate-reverse' }}
        />
      </div>
      <ParticleNetwork pointer={pointer} />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-bg" />
    </div>
  )
}
