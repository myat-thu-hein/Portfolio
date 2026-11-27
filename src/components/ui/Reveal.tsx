import { createElement, useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/utils/cn'
import { observeOnce } from '@/utils/inView'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Seconds to wait before animating (for staggering) */
  delay?: number
  as?: 'div' | 'li' | 'article'
}

/**
 * Fades content in the first time it scrolls into view.
 * Pure CSS transition (see `.reveal` in globals.css), so it works before the
 * animation library has loaded and respects reduced-motion settings.
 */
export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const [node, setNode] = useState<HTMLElement | null>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    if (!node) return
    return observeOnce(node, () => setRevealed(true))
  }, [node])

  return createElement(
    as,
    {
      ref: setNode,
      className: cn('reveal', className),
      'data-revealed': revealed || undefined,
      style: delay ? ({ '--reveal-delay': `${delay}s` } as CSSProperties) : undefined,
    },
    children,
  )
}
