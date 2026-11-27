import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToSection } from '@/utils/scroll'

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  /** id of a section on the home page */
  to: string
  children: ReactNode
  /** Called before navigating (e.g. to close the mobile menu) */
  onNavigate?: () => void
  /** Wait a couple of frames before scrolling (lets overlays unmount first) */
  deferScroll?: boolean
}

/**
 * Link to a home-page section. Smooth-scrolls when already on the home page,
 * otherwise navigates to "/#section" (React Router then scrolls to it).
 */
export function SectionLink({ to, children, onNavigate, deferScroll, onClick, ...rest }: Props) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const href = to === 'home' ? '/' : `/#${to}`

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    event.preventDefault()
    onNavigate?.()
    if (pathname === '/') {
      if (deferScroll) requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(to)))
      else scrollToSection(to)
    } else {
      navigate(href)
    }
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
