import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { useI18n } from '@/i18n/context'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode }

/** Opens in a new tab and tells screen-reader users that it does (also when an aria-label is set). */
export function ExternalLink({ children, 'aria-label': ariaLabel, ...props }: Props) {
  const { t } = useI18n()
  return (
    <a target="_blank" rel="noopener noreferrer" aria-label={ariaLabel ? `${ariaLabel} ${t.a11y.opensInNewTab}` : undefined} {...props}>
      {children}
      {!ariaLabel && <span className="sr-only"> {t.a11y.opensInNewTab}</span>}
    </a>
  )
}
