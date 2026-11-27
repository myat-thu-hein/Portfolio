import { useEffect, useRef, useState } from 'react'
import { useInViewport } from '@/hooks/useInViewport'
import { useMotionPreference } from '@/hooks/useMotionPreference'
import { usePageVisible } from '@/hooks/usePageVisible'
import { useI18n } from '@/i18n/context'

const TYPE_MS = 55
const DELETE_MS = 28
const HOLD_MS = 1900
const GAP_MS = 350

type Phase = 'typing' | 'holding' | 'deleting'

/**
 * Types each role, holds it, deletes it, moves on. Pauses off-screen / in background tabs.
 * Screen readers get the full list once; with reduced motion or animations paused,
 * every role is shown statically instead.
 */
export function TypedRoles({ roles }: { roles: string[] }) {
  const { t } = useI18n()
  const { animate } = useMotionPreference()
  const ref = useRef<HTMLParagraphElement>(null)
  const inView = useInViewport(ref)
  const pageVisible = usePageVisible()
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(0)
  const [phase, setPhase] = useState<Phase>('typing')
  const running = animate && inView && pageVisible
  const role = roles[index % roles.length]

  useEffect(() => {
    if (!running) return
    let delay: number
    let step: () => void
    if (phase === 'typing') {
      if (length < role.length) {
        delay = TYPE_MS + Math.random() * 45
        step = () => setLength((n) => n + 1)
      } else {
        delay = 0
        step = () => setPhase('holding')
      }
    } else if (phase === 'holding') {
      delay = HOLD_MS
      step = () => setPhase('deleting')
    } else if (length > 0) {
      delay = DELETE_MS
      step = () => setLength((n) => n - 1)
    } else {
      delay = GAP_MS
      step = () => {
        setIndex((i) => (i + 1) % roles.length)
        setPhase('typing')
      }
    }
    const timer = window.setTimeout(step, delay)
    return () => window.clearTimeout(timer)
  }, [running, phase, length, role, roles.length])

  return (
    <p ref={ref} lang="en" className="flex min-h-[1.75rem] flex-wrap items-center gap-x-2 font-mono text-[0.9375rem] sm:text-lg">
      <span className="sr-only">
        {t.hero.rolesLabel}: {roles.join(', ')}
      </span>
      <span aria-hidden className="select-none text-accent-2-fg">
        &gt;_
      </span>
      {animate ? (
        <span aria-hidden className="text-fg">
          {role.slice(0, length)}
          <span className="animate-caret ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.15em] bg-accent-2/80" />
        </span>
      ) : (
        // Each role stays on one line; wrapping happens only between roles.
        <span aria-hidden className="text-fg-muted">
          {roles.map((r, i) => (
            <span key={r} className="whitespace-nowrap">
              {i > 0 && <span className="px-2 text-fg-subtle">·</span>}
              {r}
            </span>
          ))}
        </span>
      )}
    </p>
  )
}
