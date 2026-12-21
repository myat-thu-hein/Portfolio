import { Download, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useEffect, useRef } from 'react'
import { personalInfo } from '@/data/personalInfo'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { useSocialLinks } from '@/hooks/useSocialLinks'
import { useI18n } from '@/i18n/context'
import { cn } from '@/utils/cn'
import { visibleSections } from '@/utils/content'
import { buttonStyles } from '../ui/buttonStyles'
import { ExternalLink } from '../ui/ExternalLink'
import { LanguageSegmented } from './LanguageSwitcher'
import { Monogram, Wordmark } from './Logo'
import { SectionLink } from './SectionLink'
import { ThemeToggle } from './ThemeToggle'

interface MobileMenuProps {
  open: boolean
  /** Close and return focus to the menu button (Escape, close button, backdrop) */
  onClose: () => void
  /** Close because a section link was chosen */
  onNavigate: () => void
  active?: string
}

const FOCUSABLE = 'a[href], button:not([disabled])'

export function MobileMenu({ open, onClose, onNavigate, active }: MobileMenuProps) {
  const { t } = useI18n()
  const socialLinks = useSocialLinks()
  const panelRef = useRef<HTMLDivElement>(null)
  useLockBodyScroll(open)

  // Move focus to the first menu link once, when the panel opens.
  useEffect(() => {
    if (!open) return
    const frame = requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus())
    return () => cancelAnimationFrame(frame)
  }, [open])

  // Escape closes; Tab / Shift+Tab stay inside the panel.
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      const panel = panelRef.current
      if (e.key !== 'Tab' || !panel) return
      const focusables = panel.querySelectorAll<HTMLElement>(FOCUSABLE)
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  // Close automatically when the viewport grows to the desktop layout.
  useEffect(() => {
    if (!open) return
    const mq = window.matchMedia('(min-width: 64rem)')
    const onChange = () => mq.matches && onNavigate()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [open, onNavigate])

  return (
    <AnimatePresence>
      {open && (
        <m.div
          key="mobile-menu"
          className="fixed inset-0 z-50 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div aria-hidden className="absolute inset-0 bg-bg/70 backdrop-blur-sm" onClick={onClose} />
          <m.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={t.a11y.menu}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 40 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto border-l border-line bg-bg-elevated shadow-lift"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
              <div className="flex items-center gap-3">
                <Monogram />
                <Wordmark />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.a11y.closeMenu}
                className="grid size-10 place-items-center rounded-full border border-line text-fg hover:bg-fg/5"
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>

            <nav aria-label={t.a11y.mainNav} className="px-3 py-4">
              <ul className="space-y-1">
                {visibleSections.map((id, i) => (
                  <m.li
                    key={id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i + 0.08, duration: 0.3 }}
                  >
                    <SectionLink
                      to={id}
                      deferScroll
                      onNavigate={onNavigate}
                      data-autofocus={i === 0 ? '' : undefined}
                      aria-current={active === id ? 'location' : undefined}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-4 py-3 text-lg font-medium transition-colors',
                        active === id ? 'bg-accent/10 text-fg' : 'text-fg-muted hover:bg-fg/5 hover:text-fg',
                      )}
                    >
                      <span>{t.nav[id]}</span>
                      <span aria-hidden className="font-mono text-xs text-fg-subtle">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </SectionLink>
                  </m.li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto space-y-4 border-t border-line px-4 py-5">
              <LanguageSegmented />
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.cv.url}
                  download={personalInfo.cv.fileName}
                  className={buttonStyles({ variant: 'primary', size: 'md', className: 'flex-1' })}
                >
                  <Download aria-hidden className="size-4" />
                  {t.nav.downloadCv}
                </a>
                <ThemeToggle className="border-line" />
              </div>
              <ul className="flex items-center gap-2">
                {socialLinks.map(({ key, label, href, icon: Icon, external }) => {
                  const iconOnly = key === 'email'
                  const className = buttonStyles({ variant: 'secondary', size: 'sm', className: iconOnly ? 'px-3' : 'w-full' })
                  return (
                    <li key={key} className={iconOnly ? undefined : 'flex-1'}>
                      {external ? (
                        <ExternalLink href={href} className={className}>
                          <Icon aria-hidden className="size-4" /> {label}
                        </ExternalLink>
                      ) : (
                        <a href={href} aria-label={`${label}: ${personalInfo.email}`} className={className}>
                          <Icon aria-hidden className="size-4" />
                        </a>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
