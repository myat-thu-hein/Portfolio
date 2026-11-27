import { useEffect, useState } from 'react'
import { SECTION_SCROLL_EVENT } from '@/utils/scroll'

/** Browsers with `scrollend` tell us exactly when a smooth scroll finishes. */
const SUPPORTS_SCROLLEND = typeof window !== 'undefined' && 'onscrollend' in window
/** Fallback: how long scrolling must pause before a programmatic scroll counts as finished. */
const SCROLL_IDLE_MS = 300
/** Safety net in case no scroll happens at all (e.g. already at the target). */
const LOCK_TIMEOUT_MS = 2500

/**
 * Returns the id of the section currently in view.
 * A section becomes active once its top crosses `offsetRatio` of the viewport height.
 *
 * When the app scrolls to a section itself (nav click), the target becomes active
 * immediately and stays active until scrolling stops, so the indicator doesn't flick
 * through every section in between.
 */
export function useScrollSpy(ids: readonly string[], offsetRatio = 0.35): string | undefined {
  const [active, setActive] = useState<string | undefined>(ids[0])
  const key = ids.join('|')

  useEffect(() => {
    const sectionIds = key ? key.split('|') : []
    if (sectionIds.length === 0) return
    const state = { frame: 0, idleTimer: 0, safetyTimer: 0, lockedTo: null as string | null }

    const compute = () => {
      state.frame = 0
      const line = window.innerHeight * offsetRatio
      let current: string | undefined = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top - line <= 0) current = id
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) current = sectionIds[sectionIds.length - 1]
      setActive(current)
    }

    const release = () => {
      if (!state.lockedTo) return
      window.clearTimeout(state.idleTimer)
      window.clearTimeout(state.safetyTimer)
      state.lockedTo = null
      compute()
    }

    const onScroll = () => {
      if (state.lockedTo) {
        if (!SUPPORTS_SCROLLEND) {
          window.clearTimeout(state.idleTimer)
          state.idleTimer = window.setTimeout(release, SCROLL_IDLE_MS)
        }
      } else if (!state.frame) {
        state.frame = requestAnimationFrame(compute)
      }
    }

    const onProgrammaticScroll = (event: Event) => {
      const target = (event as CustomEvent<string>).detail
      if (!sectionIds.includes(target)) return
      state.lockedTo = target
      setActive(target)
      window.clearTimeout(state.safetyTimer)
      state.safetyTimer = window.setTimeout(release, LOCK_TIMEOUT_MS)
    }

    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('scrollend', release)
    window.addEventListener(SECTION_SCROLL_EVENT, onProgrammaticScroll)
    return () => {
      cancelAnimationFrame(state.frame)
      window.clearTimeout(state.idleTimer)
      window.clearTimeout(state.safetyTimer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('scrollend', release)
      window.removeEventListener(SECTION_SCROLL_EVENT, onProgrammaticScroll)
    }
  }, [key, offsetRatio])

  return active
}
