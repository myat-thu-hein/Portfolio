import { cn } from '@/utils/cn'
import { brandIcons, genericIcons } from './techIcons'

interface TechIconProps {
  name: string
  className?: string
  /** Use the brand colour instead of currentColor */
  colored?: boolean
}

/** Near-black brand colours (Next.js, GitHub, Vercel…) would vanish on dark backgrounds. */
function isVeryDark(hex: string) {
  const n = parseInt(hex, 16)
  const luminance = 0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)
  return luminance < 48
}

export function TechIcon({ name, className, colored = false }: TechIconProps) {
  const brand = brandIcons[name]
  if (brand) {
    const fill = colored && !isVeryDark(brand.hex) ? `#${brand.hex}` : 'currentColor'
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className={cn('size-3.5 shrink-0', className)}
        fill={fill}
      >
        <path d={brand.path} />
      </svg>
    )
  }
  const Generic = genericIcons[name]
  if (Generic) return <Generic aria-hidden className={cn('size-3.5 shrink-0', className)} strokeWidth={2} />
  return null
}
