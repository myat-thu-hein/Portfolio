import type { PointerEvent as ReactPointerEvent } from 'react'

/** Fired when the app scrolls to a section itself (see useScrollSpy). */
export const SECTION_SCROLL_EVENT = 'portfolio:section-scroll'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Smoothly scrolls to a section on the current page, moves keyboard focus to it
 * and updates the URL hash without adding history entries.
 */
export function scrollToSection(id: string): boolean {
  const el = document.getElementById(id)
  if (!el) return false
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth'

  window.dispatchEvent(new CustomEvent<string>(SECTION_SCROLL_EVENT, { detail: id }))
  if (id === 'home') window.scrollTo({ top: 0, behavior })
  else el.scrollIntoView({ behavior, block: 'start' })

  focusWithoutScrolling(el)
  const url = id === 'home' ? window.location.pathname : `${window.location.pathname}#${id}`
  // Keep React Router's history state (key/index) intact.
  window.history.replaceState(window.history.state, '', url)
  return true
}

/** Moves focus for keyboard and screen-reader users without jumping the page. */
function focusWithoutScrolling(el: HTMLElement) {
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}

/** Scrolls to the top of the page and moves focus to the main content. */
export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  const main = document.getElementById('main')
  if (main) focusWithoutScrolling(main)
}

/** Sets CSS variables used by the `.spotlight` utility. */
export function trackSpotlight(event: ReactPointerEvent<HTMLElement>) {
  const target = event.currentTarget
  const rect = target.getBoundingClientRect()
  target.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  target.style.setProperty('--my', `${event.clientY - rect.top}px`)
}
