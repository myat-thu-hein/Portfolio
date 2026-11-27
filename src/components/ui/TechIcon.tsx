import { Braces, Cloud, MonitorSmartphone, type LucideIcon } from 'lucide-react'
import { brandIconData as b, type BrandIcon } from './brandIconData'
import { cn } from '@/utils/cn'

/** Map skill / technology names (as written in src/data) to an icon. */
const brandIcons: Record<string, BrandIcon> = {
  HTML5: b.html5,
  CSS3: b.css,
  CSS: b.css,
  JavaScript: b.javascript,
  TypeScript: b.typescript,
  React: b.react,
  Python: b.python,
  'Node.js': b.nodejs,
  'Express.js': b.express,
  MySQL: b.mysql,
  PostgreSQL: b.postgresql,
  Figma: b.figma,
  Docker: b.docker,
  'Git and GitHub': b.git,
  Git: b.git,
  GitHub: b.github,
  Linux: b.linux,
  'Linux Fundamentals': b.linux,
}

const genericIcons: Record<string, LucideIcon> = {
  'Amazon Web Services (AWS)': Cloud,
  AWS: Cloud,
  'REST APIs': Braces,
  'Responsive Web Design': MonitorSmartphone,
}

interface TechIconProps {
  name: string
  className?: string
  /** Use the brand colour instead of currentColor */
  colored?: boolean
}

export function TechIcon({ name, className, colored = false }: TechIconProps) {
  const brand = brandIcons[name]
  if (brand) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className={cn('size-3.5 shrink-0', className)}
        fill={colored ? `#${brand.hex}` : 'currentColor'}
      >
        <path d={brand.path} />
      </svg>
    )
  }
  const Generic = genericIcons[name]
  if (Generic) return <Generic aria-hidden className={cn('size-3.5 shrink-0', className)} strokeWidth={2} />
  return null
}
