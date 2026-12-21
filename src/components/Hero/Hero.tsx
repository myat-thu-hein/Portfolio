import { ArrowDown, ArrowRight, CodeXml, Download, Mail, PenTool, type LucideIcon } from 'lucide-react'
import { personalInfo } from '@/data/personalInfo'
import { useSocialLinks } from '@/hooks/useSocialLinks'
import { useI18n } from '@/i18n/context'
import type { ColorTheme, SkillCategoryId } from '@/types'
import { cn } from '@/utils/cn'
import { visibleSections } from '@/utils/content'
import { SectionLink } from '../Navbar/SectionLink'
import { buttonStyles } from '../ui/buttonStyles'
import { MotionToggle } from '../ui/MotionToggle'
import { PulseDot } from '../ui/PulseDot'
import { HeroBackground } from './HeroBackground'
import { ProfilePortrait } from './ProfilePortrait'
import { TypedRoles } from './TypedRoles'

/** Professional interests; each links to its card in the Skills section. */
const interests: { id: SkillCategoryId; icon: LucideIcon; theme: ColorTheme }[] = [
  { id: 'fullstack', icon: CodeXml, theme: 'blue' },
  { id: 'uiux', icon: PenTool, theme: 'violet' },
]

/** Delay for the staggered CSS entrance (`animate-enter`, defined in globals.css). */
const stagger = (step: number) => ({ animationDelay: `${0.05 + step * 0.08}s` })

/** The name rises letter by letter from behind a mask. Screen readers get the plain name. */
function AnimatedName({ name, delay }: { name: string; delay: number }) {
  let letter = 0
  return (
    <>
      {name.split(' ').map((word, wi) => (
        <span key={wi}>
          {wi > 0 && ' '}
          <span aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            {[...word].map((ch, ci) => (
              <span key={ci} className="animate-rise inline-block" style={{ animationDelay: `${delay + letter++ * 0.03}s` }}>
                {ch}
              </span>
            ))}
          </span>
        </span>
      ))}
    </>
  )
}

export function Hero() {
  const { t, l } = useI18n()
  const { availability, headline, intro, typedRoles, name, cv } = personalInfo
  const hasProjects = visibleSections.includes('projects')
  const socials = useSocialLinks().filter((s) => s.key !== 'email')

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative isolate overflow-hidden pb-28 pt-28 outline-none sm:pt-36 lg:flex lg:min-h-[min(100svh,60rem)] lg:items-center lg:pb-32 lg:pt-28"
    >
      <HeroBackground />

      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
        {/* Text column */}
        <div className="order-2 lg:order-1">
          {availability.open && (
            <p
              style={stagger(0)}
              className={cn(
                'animate-enter card mb-8 inline-flex max-w-full items-center gap-2.5 rounded-full py-1.5 pl-2.5 pr-4 backdrop-blur-md',
                'text-xs font-medium leading-tight text-fg-muted',
                // Burmese text is taller and may wrap: give it room
                '[&:lang(my)]:rounded-2xl [&:lang(my)]:py-2 [&:lang(my)]:leading-relaxed',
              )}
            >
              <PulseDot />
              <span>{l(availability.text)}</span>
            </p>
          )}

          <p style={stagger(1)} className="animate-enter mb-2 text-lg font-medium text-fg-muted sm:text-xl">
            {t.hero.greeting}
          </p>
          <h1
            id="home-title"
            lang="en"
            aria-label={name}
            className="text-[2.75rem] font-semibold leading-[1] tracking-[-0.045em] text-fg xs:text-[3.25rem] sm:text-7xl xl:text-[5.25rem]"
          >
            <AnimatedName name={name} delay={0.15} />
          </h1>

          <div style={stagger(4)} className="animate-enter mt-6">
            <TypedRoles roles={typedRoles} />
          </div>

          {/* Each headline line slides up from behind a mask; the middle one carries a gradient. */}
          <p className="mt-7 max-w-2xl text-xl font-medium leading-snug tracking-tight text-fg sm:text-2xl">
            {headline.map((line, i) => (
              <span key={i} className="-mb-[0.15em] block overflow-hidden pb-[0.15em]">
                <span className="animate-rise block" style={{ animationDelay: `${0.5 + i * 0.1}s` }}>
                  <span className={cn(i === 1 ? 'text-gradient-flow' : i === 2 && 'text-fg-muted')}>{l(line)}</span>
                </span>
              </span>
            ))}
          </p>

          <p style={stagger(5)} className="animate-enter mt-6 max-w-xl text-base leading-relaxed text-fg-muted sm:text-[1.0625rem]">
            {l(intro)}
          </p>

          {/* Main calls to action */}
          <div style={stagger(6)} className="animate-enter mt-9 flex flex-col gap-3 xs:flex-row xs:flex-wrap xs:items-center">
            {hasProjects && (
              <SectionLink to="projects" className={buttonStyles({ variant: 'primary', size: 'lg' })}>
                {t.hero.ctaProjects}
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
              </SectionLink>
            )}
            <SectionLink to="contact" className={buttonStyles({ variant: hasProjects ? 'secondary' : 'primary', size: 'lg' })}>
              <Mail aria-hidden className="size-4" />
              {t.hero.ctaContact}
            </SectionLink>
            <a
              href={cv.url}
              download={cv.fileName}
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium text-fg-muted underline-offset-4 transition-colors hover:text-fg hover:underline xs:justify-start"
            >
              <Download aria-hidden className="size-4 transition-transform group-hover:translate-y-0.5" />
              {t.hero.ctaCv}
            </a>
          </div>

          {/* Professional interests (each links to its Skills card) + social links */}
          <div style={stagger(7)} className="animate-enter mt-10 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p id="hero-interests" className="label-caps mb-3 text-fg-subtle">
                {t.hero.interestsLabel}
              </p>
              <ul aria-labelledby="hero-interests" className="flex flex-wrap items-center gap-2">
                {interests.map(({ id, icon: Icon, theme }) => (
                  <li key={id} className={`cat-${theme}`}>
                    <SectionLink
                      to={`skills-${id}`}
                      className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1 pr-3.5 text-[0.8125rem] font-medium text-fg backdrop-blur-sm transition-colors duration-300 hover:border-cat/50 hover:bg-cat/[0.07]"
                    >
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-cat/14 text-cat-fg ring-1 ring-cat/25">
                        <Icon aria-hidden className="size-3.5" />
                      </span>
                      {t.hero.interests[id]}
                    </SectionLink>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="flex items-center gap-2" aria-label={t.footer.connect}>
              {socials.map(({ key, label, href, icon: Icon }) => (
                <li key={key}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="grid size-10 place-items-center rounded-full border border-line bg-surface text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
                  >
                    <Icon aria-hidden className="size-[1.05rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Portrait column */}
        <div className="animate-enter-lift order-1 pb-10 lg:order-2 lg:pb-0" style={{ animationDelay: '0.1s' }}>
          <ProfilePortrait />
        </div>
      </div>

      <MotionToggle className="absolute bottom-6 right-4 sm:right-6 lg:right-8" />

      <SectionLink
        to="about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-fg-subtle transition-colors hover:text-fg lg:flex [@media(max-height:820px)]:lg:hidden"
      >
        {t.hero.scroll}
        <ArrowDown aria-hidden className="size-3.5 animate-bounce" />
      </SectionLink>
    </section>
  )
}
