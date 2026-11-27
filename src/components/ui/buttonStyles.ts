import { cn } from '@/utils/cn'

export type Variant = 'primary' | 'secondary' | 'ghost' | 'outline'
export type Size = 'sm' | 'md' | 'lg'

export interface StyleOptions {
  variant?: Variant
  size?: Size
  className?: string
}

const base =
  'group/btn relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl font-medium transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60 aria-disabled:cursor-progress aria-disabled:opacity-70 active:translate-y-px'

const variants: Record<Variant, string> = {
  primary:
    'bg-accent-solid text-white shadow-[0_1px_0_0_rgb(255_255_255/0.18)_inset,0_10px_30px_-12px_var(--glow)] hover:bg-accent-solid-hover hover:shadow-[0_1px_0_0_rgb(255_255_255/0.18)_inset,0_14px_36px_-10px_var(--glow)]',
  secondary:
    'border border-line bg-surface-strong text-fg shadow-soft hover:border-line-strong hover:bg-bg-sunken dark:hover:bg-[#162033]',
  outline: 'border border-line text-fg hover:border-accent/60 hover:text-accent-fg',
  ghost: 'text-fg-muted hover:bg-fg/5 hover:text-fg',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-[0.9375rem]',
  lg: 'h-12 px-6 text-base',
}

export function buttonStyles({ variant = 'primary', size = 'md', className }: StyleOptions = {}) {
  return cn(base, variants[variant], sizes[size], className)
}
