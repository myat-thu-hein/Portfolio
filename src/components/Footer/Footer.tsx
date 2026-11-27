import { ArrowUp } from 'lucide-react'
import { personalInfo } from '@/data/personalInfo'
import { siteConfig } from '@/data/site'
import { useSocialLinks } from '@/hooks/useSocialLinks'
import { useI18n } from '@/i18n/context'
import { visibleSections, type SectionId } from '@/utils/content'
import { scrollToTop } from '@/utils/scroll'
import { Monogram } from '../Navbar/Logo'
import { SectionLink } from '../Navbar/SectionLink'
import { ExternalLink } from '../ui/ExternalLink'

const QUICK_LINKS: SectionId[] = ['home', 'about', 'skills', 'projects', 'contact']
const iconLinkClass =
  'grid size-11 place-items-center rounded-xl border border-line bg-surface text-fg-muted transition-colors hover:border-accent/40 hover:text-fg'

export function Footer() {
  const { t } = useI18n()
  const socialLinks = useSocialLinks()
  const { name, email } = personalInfo
  // Only link to sections that are actually on the page.
  const quickLinks = QUICK_LINKS.filter((id) => visibleSections.includes(id))

  return (
    <footer className="relative border-t border-line bg-bg-elevated/60">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/50 to-transparent" />
      <div className="container-page py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <div className="flex items-center gap-3">
              <Monogram />
              <p lang="en" className="text-lg font-semibold uppercase tracking-[0.2em] text-fg">
                {name}
              </p>
            </div>
            <p className="mt-4 max-w-sm leading-relaxed text-fg-muted">{t.footer.tagline}</p>
          </div>

          <nav aria-label={t.footer.quickNav}>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-fg-subtle">{t.footer.quickNav}</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-1">
              {quickLinks.map((id) => (
                <li key={id}>
                  <SectionLink to={id} className="text-sm text-fg-muted transition-colors hover:text-fg">
                    {t.nav[id]}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-fg-subtle">{t.footer.connect}</h2>
            <ul className="flex gap-2">
              {socialLinks.map(({ key, label, href, icon: Icon, external }) => {
                const accessibleName = key === 'email' ? `${label}: ${email}` : label
                return (
                  <li key={key}>
                    {external ? (
                      <ExternalLink href={href} aria-label={accessibleName} title={label} className={iconLinkClass}>
                        <Icon aria-hidden className="size-[1.125rem]" />
                      </ExternalLink>
                    ) : (
                      <a href={href} aria-label={accessibleName} title={label} className={iconLinkClass}>
                        <Icon aria-hidden className="size-[1.125rem]" />
                      </a>
                    )}
                  </li>
                )
              })}
            </ul>
            <a href={`mailto:${email}`} className="mt-4 block break-all text-sm text-fg-muted transition-colors hover:text-fg">
              {email}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-sm text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} <span lang="en">{name}</span>. {t.footer.rights}
          </p>
          <div className="flex items-center gap-4">
            <p className="hidden md:block">{t.footer.builtWith}</p>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-fg-muted transition-colors hover:text-fg"
            >
              <ArrowUp aria-hidden className="size-4" />
              {t.a11y.backToTop}
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
