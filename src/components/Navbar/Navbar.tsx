import { Download, Menu } from 'lucide-react'
import { m } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { personalInfo } from '@/data/personalInfo'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { useI18n } from '@/i18n/context'
import { cn } from '@/utils/cn'
import { navSections, visibleSections } from '@/utils/content'
import { buttonStyles } from '../ui/buttonStyles'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Monogram, Wordmark } from './Logo'
import { MobileMenu } from './MobileMenu'
import { SectionLink } from './SectionLink'
import { ThemeToggle } from './ThemeToggle'

export function Navbar() {
  const { t } = useI18n()
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const spied = useScrollSpy(isHome ? visibleSections : [])
  const active = isHome ? spied : pathname.startsWith('/projects') ? 'projects' : undefined

  // Stable callbacks: the mobile menu's effects depend on them.
  const dismissMenu = useCallback(() => setMenuOpen(false), [])
  const closeMenuAndRefocus = useCallback(() => {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu when the route changes (e.g. browser back button).
  const [menuPath, setMenuPath] = useState(pathname)
  if (menuPath !== pathname) {
    setMenuPath(pathname)
    setMenuOpen(false)
  }

  return (
    <>
      {/* Floating glass bar: transparent over the hero, more solid once the page scrolls */}
      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-4">
        <nav
          aria-label={t.a11y.mainNav}
          className={cn(
            'mx-auto flex h-14 max-w-[74rem] items-center gap-3 rounded-full border pl-2 pr-2 transition-[background-color,border-color,box-shadow] duration-300 sm:pl-2.5',
            scrolled || menuOpen
              ? 'glass border-line shadow-[inset_0_1px_0_0_var(--highlight),0_18px_40px_-24px_hsl(var(--shadow-color)/0.55)]'
              : 'border-transparent bg-transparent',
          )}
        >
          <SectionLink to="home" className="group flex items-center gap-3 rounded-full pr-2" onNavigate={dismissMenu}>
            <Monogram className="transition-transform duration-300 group-hover:scale-105" />
            <Wordmark aria-hidden className="hidden sm:inline lg:hidden xl:inline" />
            <span className="sr-only">{t.a11y.home}</span>
          </SectionLink>

          <ul className="mx-auto hidden items-center gap-0.5 lg:flex">
            {navSections.map((id) => {
              const isActive = active === id
              return (
                <li key={id}>
                  <SectionLink
                    to={id}
                    aria-current={isActive ? (isHome ? 'location' : 'true') : undefined}
                    className={cn(
                      'relative isolate block rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
                      isActive ? 'text-fg' : 'text-fg-muted hover:text-fg',
                    )}
                  >
                    {isActive && (
                      <m.span
                        layoutId="nav-active"
                        aria-hidden
                        className="absolute inset-0 -z-10 rounded-full border border-line bg-fg/[0.06] shadow-[inset_0_1px_0_0_var(--highlight)]"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    {t.nav[id]}
                  </SectionLink>
                </li>
              )
            })}
          </ul>

          <div className="ml-auto flex items-center gap-0.5 lg:ml-0">
            <LanguageSwitcher className="hidden sm:block" />
            <ThemeToggle />
            <span className="ml-1.5 hidden md:block">
              <a href={personalInfo.cv.url} download={personalInfo.cv.fileName} className={buttonStyles({ variant: 'primary', size: 'sm' })}>
                <Download aria-hidden className="size-4" />
                {t.nav.downloadCv}
              </a>
            </span>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
              className="ml-1 grid size-10 place-items-center rounded-full border border-line text-fg transition-colors hover:bg-fg/5 lg:hidden"
            >
              <Menu aria-hidden className="size-5" />
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenuAndRefocus} onNavigate={dismissMenu} active={active} />
    </>
  )
}
