import { ArrowDown, ArrowRight, Cloud, CodeXml, Download, Mail, PenTool, Wrench, type LucideIcon } from 'lucide-react'
import { useRef, type PointerEvent } from 'react'
import { personalInfo } from '@/data/personalInfo'
import { useI18n } from '@/i18n/context'
import type { ColorTheme, SkillCategoryId } from '@/types'
import { cn } from '@/utils/cn'
import { visibleSections } from '@/utils/content'
import { SectionLink } from '../Navbar/SectionLink'
import { buttonStyles } from '../ui/buttonStyles'
import { MotionToggle } from '../ui/MotionToggle'
import { PulseDot } from '../ui/PulseDot'
import { HeroBackground } from './HeroBackground'
import type { PointerState } from './ParticleNetwork'
import { ProfilePortrait } from './ProfilePortrait'
import { TypedRoles } from './TypedRoles'

/** Professional interests; each links to its card in the Skills section. */
const interests: { id: Exclude<SkillCategoryId, 'cloud'>; icon: LucideIcon; theme: ColorTheme }[] = [
  { id: 'fullstack', icon: CodeXml, theme: 'blue' },
  { id: 'uiux', icon: PenTool, theme: 'violet' },
  { id: 'it', icon: Wrench, theme: 'emerald' },
]

const chipClass =
  'group inline-flex items-center gap-2 rounded-xl border bg-surface/80 py-1.5 pl-1.5 pr-3 text-[0.8125rem] font-medium text-fg backdrop-blur-sm transition-[border-color,background-color,translate] duration-300 hover:-translate-y-0.5'
const chipIconClass = 'grid size-6 shrink-0 place-items-center rounded-lg bg-cat/12 text-cat-fg ring-1 ring-cat/20'

/** Delay for the staggered CSS entrance (`animate-enter`, defined in globals.css). */
const stagger = (step: number) => ({ animationDelay: `${0.05 + step * 0.08}s` })

/** "MYAT THU HEIN" rises letter by letter from behind a mask. Screen readers get the plain name. */
function AnimatedName({ name, delay }: { name: string; delay: number }) {
  let letter = 0
  return (
    <>
      {name.split(' ').map((word, wi) => (
        <span key={wi}>
          {wi > 0 && ' '}
          <span aria-hidden className="inline-block overflow-hidden pb-[0.06em] align-bottom">
            {[...word].map((ch, ci) => (
              <span key={ci} className="animate-rise inline-block" style={{ animationDelay: `${delay + letter++ * 0.035}s` }}>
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
  const { availability, headline, intro, typedRoles, name, cv, currentlyLearning } = personalInfo
  const hasProjects = visibleSections.includes('projects')

  // Pointer position for the grid light, particle links and icon parallax (desktop pointers only).
  const sectionRef = useRef<HTMLElement>(null)
  const pointer = useRef<PointerState>({ x: 0, y: 0, active: false })
  const frame = useRef(0)
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    pointer.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true }
    if (frame.current) return
    frame.current = requestAnimationFrame(() => {
      frame.current = 0
      const { x, y } = pointer.current
      el.style.setProperty('--hx', `${x}px`)
      el.style.setProperty('--hy', `${y}px`)
      el.style.setProperty('--nx', ((x / rect.width) * 2 - 1).toFixed(3))
      el.style.setProperty('--ny', ((y / rect.height) * 2 - 1).toFixed(3))
      el.dataset.pointer = 'on'
    })
  }
  const onPointerLeave = () => {
    pointer.current = { ...pointer.current, active: false }
    if (sectionRef.current) sectionRef.current.dataset.pointer = 'off'
  }

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="home-title"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="group/hero relative isolate overflow-hidden pb-24 pt-28 outline-none sm:pt-32 lg:flex lg:min-h-[min(100svh,62rem)] lg:items-center lg:pb-28 lg:pt-24"
    >
      <HeroBackground pointer={pointer} />

      <div className="container-page grid grid-cols-1 items-center gap-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
        {/* Text column */}
        <div className="order-2 lg:order-1">
          {availability.open && (
            <p
              style={stagger(0)}
              className={cn(
                'animate-enter mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/[0.08] py-1.5 pl-2.5 pr-3.5',
                'text-[0.65rem] font-semibold uppercase leading-tight tracking-[0.06em] text-emerald-700 xs:text-[0.6875rem] xs:tracking-[0.12em] dark:text-emerald-300',
                // Burmese text is taller and may wrap: give it room
                '[&:lang(my)]:rounded-2xl [&:lang(my)]:py-2 [&:lang(my)]:leading-relaxed',
              )}
            >
              <PulseDot />
              <span>{l(availability.text)}</span>
            </p>
          )}

          <p style={stagger(1)} className="animate-enter mb-3 font-mono text-sm text-fg-muted">
            {t.hero.greeting}
          </p>
          <h1
            id="home-title"
            lang="en"
            aria-label={name}
            className="text-[2.6rem] font-bold uppercase leading-[1.02] tracking-[-0.035em] text-fg xs:text-5xl sm:text-6xl xl:text-[4.75rem]"
          >
            <AnimatedName name={name} delay={0.2} />
          </h1>

          <div style={stagger(4)} className="animate-enter mt-5">
            <TypedRoles roles={typedRoles} />
          </div>

          {/* Each headline line slides up from behind a mask; the middle one carries a drifting gradient. */}
          <p className="display mt-7 max-w-2xl text-2xl font-semibold leading-snug tracking-tight text-fg sm:text-[1.75rem]">
            {headline.map((line, i) => (
              <span key={i} className="-mb-[0.15em] block overflow-hidden pb-[0.15em]">
                <span className="animate-rise block" style={{ animationDelay: `${0.55 + i * 0.12}s` }}>
                  <span className={cn(i === 1 && 'text-gradient-flow')}>{l(line)}</span>
                </span>
              </span>
            ))}
          </p>

          <p style={stagger(5)} className="animate-enter mt-6 max-w-2xl text-base leading-relaxed text-fg-muted sm:text-[1.0625rem]">
            {l(intro)}
          </p>

          {/* Professional interests, then what I'm currently learning (styled differently on purpose:
              it is something I'm studying, not experience). */}
          <div style={stagger(6)} className="animate-enter mt-7">
            <p id="hero-interests" className="label-caps mb-2.5 text-fg-subtle">
              {t.hero.interestsLabel}
            </p>
            <ul aria-labelledby="hero-interests" className="flex flex-wrap items-center gap-2">
              {interests.map(({ id, icon: Icon, theme }) => (
                <li key={id} className={`cat-${theme}`}>
                  <SectionLink to={`skills-${id}`} className={cn(chipClass, 'border-line hover:border-cat/50 hover:bg-cat/[0.06]')}>
                    <span className={chipIconClass}>
                      <Icon aria-hidden className="size-3.5" />
                    </span>
                    {t.hero.interests[id]}
                  </SectionLink>
                </li>
              ))}
              <li className="cat-cyan">
                <SectionLink to="skills-cloud" className={cn(chipClass, 'border-dashed border-cat/45 hover:border-cat/70 hover:bg-cat/[0.06]')}>
                  <span className={chipIconClass}>
                    <Cloud aria-hidden className="size-3.5" />
                  </span>
                  <span>
                    <span className="text-cat-fg">{t.hero.learningLabel}:</span> {l(currentlyLearning)}
                  </span>
                </SectionLink>
              </li>
            </ul>
          </div>

          <div style={stagger(7)} className="animate-enter mt-9 flex flex-col gap-3 xs:flex-row xs:flex-wrap xs:items-center">
            {hasProjects && (
              <SectionLink to="projects" className={buttonStyles({ variant: 'primary', size: 'lg' })}>
                {t.hero.ctaProjects}
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
              </SectionLink>
            )}
            <a href={cv.url} download={cv.fileName} className={buttonStyles({ variant: hasProjects ? 'secondary' : 'primary', size: 'lg' })}>
              <Download aria-hidden className="size-4" />
              {t.hero.ctaCv}
            </a>
            <SectionLink to="contact" className={buttonStyles({ variant: 'ghost', size: 'lg', className: 'xs:px-4' })}>
              <Mail aria-hidden className="size-4" />
              {t.hero.ctaContact}
            </SectionLink>
          </div>
        </div>

        {/* Portrait column */}
        <div className="animate-enter-lift order-1 pb-6 lg:order-2 lg:pb-0" style={{ animationDelay: '0.1s' }}>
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
