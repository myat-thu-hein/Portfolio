import { cn } from '@/utils/cn'

export type Variant = 'primary' | 'secondary' | 'ghost' | 'outline'
export type Size = 'sm' | 'md' | 'lg'

export interface StyleOptions {
  variant?: Variant
  size?: Size
  className?: string
}

const base =
  'group/btn relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-[background-color,border-color,color,box-shadow,transform,filter] duration-200 ease-out select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60 aria-disabled:cursor-progress aria-disabled:opacity-70 active:scale-[0.98]'

const variants: Record<Variant, string> = {
  // Indigo → violet gradient with a soft glow; brightens on hover
  primary:
    'bg-linear-to-br from-accent-solid to-accent-solid-2 text-white shadow-[inset_0_1px_0_0_rgb(255_255_255/0.22),0_8px_24px_-10px_var(--glow)] hover:brightness-110 hover:shadow-[inset_0_1px_0_0_rgb(255_255_255/0.22),0_14px_34px_-10px_var(--glow)]',
  secondary:
    'border border-line bg-surface-strong text-fg shadow-[inset_0_1px_0_0_var(--highlight)] hover:border-line-strong hover:bg-bg-sunken dark:bg-white/[0.04] dark:hover:bg-white/[0.08]',
  outline: 'border border-line text-fg hover:border-accent/60 hover:text-accent-fg',
  ghost: 'text-fg-muted hover:bg-fg/5 hover:text-fg',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[0.9375rem]',
  lg: 'h-12 px-6 text-[0.9375rem] sm:h-[3.25rem] sm:px-7',
}

export function buttonStyles({ variant = 'primary', size = 'md', className }: StyleOptions = {}) {
  return cn(base, variants[variant], sizes[size], className)
}
