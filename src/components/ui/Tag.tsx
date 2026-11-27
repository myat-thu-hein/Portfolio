import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface TagProps {
  children: ReactNode
  className?: string
  /** sm: compact chips on cards · md: slightly larger, tinted chips */
  size?: 'sm' | 'md'
  /** Render as a list item when the tag sits inside <ul> */
  as?: 'span' | 'li'
  lang?: string
  style?: CSSProperties
}

const sizes = {
  sm: 'gap-1.5 rounded-md px-2 py-0.5',
  md: 'gap-1.5 rounded-lg bg-bg-sunken/70 px-2.5 py-1 dark:bg-white/[0.03]',
}

/** Neutral label chip used for technologies, skills and roles. */
export function Tag({ children, className, size = 'sm', as: Component = 'span', lang, style }: TagProps) {
  return (
    <Component
      lang={lang}
      style={style}
      className={cn('inline-flex items-center border border-line text-xs font-medium text-fg-muted', sizes[size], className)}
    >
      {children}
    </Component>
  )
}
