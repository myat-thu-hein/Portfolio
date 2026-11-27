import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Check,
  ChevronRight,
  ImageIcon,
  Info,
  Layers,
  MonitorPlay,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ProjectCover } from '@/components/Projects/ProjectCover'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { PlaceholderBadge } from '@/components/ui/PlaceholderBadge'
import { Reveal } from '@/components/ui/Reveal'
import { TechIcon } from '@/components/ui/TechIcon'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { useI18n } from '@/i18n/context'
import { cn } from '@/utils/cn'
import { caseStudyProjects, type CaseStudyProject } from '@/utils/content'
import { format } from '@/utils/localize'
import { projectCoverTransition } from '@/utils/preload'
import { categoryTheme } from '@/utils/projects'
import { scrollToSection } from '@/utils/scroll'

const SECTION_KEYS = [
  'overview',
  'problem',
  'objectives',
  'technologies',
  'architecture',
  'responsibilities',
  'process',
  'challenges',
  'screenshots',
  'results',
  'repository',
  'demo',
] as const
type SectionKey = (typeof SECTION_KEYS)[number]
const sectionIds = SECTION_KEYS.map((key) => `cs-${key}`)

function CaseSection({ id, n, title, children }: { id: SectionKey; n: number; title: string; children: ReactNode }) {
  return (
    <section id={`cs-${id}`} aria-labelledby={`cs-${id}-title`} className="border-t border-line py-10 outline-none first:border-t-0 first:pt-0">
      <Reveal>
        <h2 id={`cs-${id}-title`} className="mb-5 flex items-baseline gap-3 text-xl font-semibold tracking-tight text-fg sm:text-2xl">
          <span className="font-mono text-sm font-medium text-accent-fg">{String(n).padStart(2, '0')}</span>
          {title}
        </h2>
        <div className="text-[0.9375rem] leading-relaxed text-fg-muted sm:text-base">{children}</div>
      </Reveal>
    </section>
  )
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-md bg-accent/12 text-accent-fg">
            <Check aria-hidden className="size-3.5" strokeWidth={2.5} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function LinkPanel({ icon: Icon, href, label, unavailable }: { icon: LucideIcon | typeof GitHubIcon; href?: string; label: string; unavailable: string }) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-bg-sunken text-fg dark:bg-white/[0.03]">
        <Icon aria-hidden className="size-5" />
      </span>
      {href ? (
        <>
          <p lang="en" className="min-w-0 flex-1 truncate font-mono text-sm text-fg">
            {href.replace(/^https?:\/\//, '')}
          </p>
          <ExternalLink href={href} className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
            {label}
            <ArrowUpRight aria-hidden className="size-4" />
          </ExternalLink>
        </>
      ) : (
        <p className="flex-1 text-sm text-fg-subtle">{unavailable}</p>
      )}
    </div>
  )
}

function ProjectNotFound() {
  const { t } = useI18n()
  useDocumentTitle(t.meta.notFoundTitle)
  return (
    <section className="container-page grid min-h-[70svh] place-items-center pt-24 text-center">
      <div>
        <h1 className="text-3xl font-semibold text-fg">{t.caseStudy.notFoundTitle}</h1>
        <p className="mt-3 text-fg-muted">{t.caseStudy.notFoundText}</p>
        <Link to="/#projects" className={buttonStyles({ variant: 'primary', className: 'mt-8' })}>
          <ArrowLeft aria-hidden className="size-4" />
          {t.caseStudy.back}
        </Link>
      </div>
    </section>
  )
}

function CaseStudy({ project, index }: { project: CaseStudyProject; index: number }) {
  const { t, l } = useI18n()
  const cs = project.caseStudy
  const s = t.caseStudy.sections
  const primary = project.categories[0] ?? 'fullstack'
  const active = useScrollSpy(sectionIds, 0.3)
  const prev = caseStudyProjects[index - 1]
  const next = caseStudyProjects[index + 1]

  useDocumentTitle(format(t.meta.projectTitle, { title: project.title }))

  const meta = [
    { icon: UserRound, label: t.caseStudy.role, value: project.role },
    { icon: Users, label: t.caseStudy.team, value: project.team },
    { icon: CalendarClock, label: t.caseStudy.duration, value: project.duration },
    { icon: Layers, label: t.caseStudy.category, value: project.categories.map((c) => t.projects.categories[c]).join(' · ') },
  ].filter((row) => row.value)

  return (
    <article className={`cat-${categoryTheme(primary)}`}>
      {/* Header */}
      <header className="relative isolate overflow-hidden pb-10 pt-28 sm:pt-32">
        <div aria-hidden className="bg-grid mask-fade-radial absolute inset-0 -z-10" />
        <div aria-hidden className="absolute -left-32 -top-40 -z-10 size-[30rem] rounded-full bg-cat/15 blur-[110px]" />
        <div className="container-page">
          <Link
            to="/#projects"
            viewTransition
            className="mb-8 inline-flex items-center gap-2 rounded-lg text-sm font-medium text-fg-muted transition-colors hover:text-fg"
          >
            <ArrowLeft aria-hidden className="size-4" />
            {t.caseStudy.back}
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {project.categories.map((category) => (
                  <span
                    key={category}
                    className={cn(
                      `cat-${categoryTheme(category)}`,
                      'inline-flex items-center gap-1.5 rounded-full border border-cat/30 bg-cat/10 px-2.5 py-1 text-xs font-semibold text-cat-fg',
                    )}
                  >
                    <span className="size-1.5 rounded-full bg-cat" />
                    {t.projects.categories[category]}
                  </span>
                ))}
                {project.isPlaceholder && <PlaceholderBadge />}
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl">{project.title}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-fg-muted">{l(project.summary)}</p>

              {(project.links.github || project.links.demo) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.links.github && (
                    <ExternalLink href={project.links.github} className={buttonStyles({ variant: 'secondary' })}>
                      <GitHubIcon className="size-4" />
                      {t.projects.github}
                    </ExternalLink>
                  )}
                  {project.links.demo && (
                    <ExternalLink href={project.links.demo} className={buttonStyles({ variant: 'primary' })}>
                      <ArrowUpRight aria-hidden className="size-4" />
                      {t.projects.liveDemo}
                    </ExternalLink>
                  )}
                </div>
              )}
            </div>

            {meta.length > 0 && (
              <dl className="divide-y divide-line rounded-2xl border border-line bg-surface">
                {meta.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3 px-5 py-3.5">
                    <Icon aria-hidden className="size-4 shrink-0 text-fg-subtle" />
                    <dt className="w-24 shrink-0 text-sm text-fg-muted">{label}</dt>
                    <dd className="min-w-0 flex-1 text-sm font-medium text-fg">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </header>

      {/* Cover */}
      <div className="container-page">
        <div
          className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line shadow-lift sm:aspect-[16/7]"
          style={{ viewTransitionName: projectCoverTransition(project.slug) } as CSSProperties}
        >
          <ProjectCover project={project} eager />
        </div>
        {project.isPlaceholder && (
          <p className="mt-6 flex items-start gap-3 rounded-2xl border border-dashed border-amber-500/50 bg-amber-500/[0.06] px-5 py-4 text-sm text-amber-900 dark:text-amber-200">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
            {t.caseStudy.placeholderNotice}
          </p>
        )}
      </div>

      {/* Body */}
      <div className="container-page grid grid-cols-1 gap-12 py-16 lg:grid-cols-[14rem_minmax(0,1fr)] lg:py-20">
        <aside className="hidden lg:block">
          <nav aria-label={t.caseStudy.contents} className="sticky top-24">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-fg-subtle">{t.caseStudy.contents}</p>
            <ol className="space-y-0.5 border-l border-line">
              {SECTION_KEYS.map((key, i) => {
                const isActive = active === `cs-${key}`
                return (
                  <li key={key}>
                    <a
                      href={`#cs-${key}`}
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection(`cs-${key}`)
                      }}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        '-ml-px flex gap-2.5 border-l-2 py-1.5 pl-4 text-sm transition-colors',
                        isActive ? 'border-cat font-medium text-fg' : 'border-transparent text-fg-muted hover:border-line-strong hover:text-fg',
                      )}
                    >
                      <span className="font-mono text-xs text-fg-subtle">{String(i + 1).padStart(2, '0')}</span>
                      {s[key]}
                    </a>
                  </li>
                )
              })}
            </ol>
          </nav>
        </aside>

        <div className="min-w-0 max-w-3xl">
          <CaseSection id="overview" n={1} title={s.overview}>
            <p>{cs.overview}</p>
          </CaseSection>

          <CaseSection id="problem" n={2} title={s.problem}>
            <p>{cs.problem}</p>
          </CaseSection>

          <CaseSection id="objectives" n={3} title={s.objectives}>
            <CheckList items={cs.objectives} />
          </CaseSection>

          <CaseSection id="technologies" n={4} title={s.technologies}>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  lang="en"
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 text-sm font-medium text-fg"
                >
                  <TechIcon name={tech} className="text-cat-fg" />
                  {tech}
                </li>
              ))}
            </ul>
          </CaseSection>

          <CaseSection id="architecture" n={5} title={s.architecture}>
            <p>{cs.architecture.summary}</p>
            {cs.architecture.diagram && (
              <img
                src={cs.architecture.diagram}
                alt={`${s.architecture} — ${project.title}`}
                loading="lazy"
                className="mt-6 w-full rounded-2xl border border-line"
              />
            )}
            {cs.architecture.components && cs.architecture.components.length > 0 && (
              <ol className="mt-6 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
                {cs.architecture.components.map((component, i) => (
                  <Fragment key={component.name}>
                    {i > 0 && (
                      <li aria-hidden className="flex justify-center text-fg-subtle">
                        <ChevronRight className="size-5 rotate-90 sm:rotate-0" />
                      </li>
                    )}
                    <li className="flex-1 rounded-2xl border border-line bg-surface p-4">
                      <p className="font-semibold text-fg">{component.name}</p>
                      <p className="mt-1 text-sm text-fg-muted">{component.description}</p>
                    </li>
                  </Fragment>
                ))}
              </ol>
            )}
          </CaseSection>

          <CaseSection id="responsibilities" n={6} title={s.responsibilities}>
            <CheckList items={cs.responsibilities} />
          </CaseSection>

          <CaseSection id="process" n={7} title={s.process}>
            <ol className="relative space-y-6 border-l border-line pl-6">
              {cs.process.map((step, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[2.0625rem] top-0 grid size-5 place-items-center rounded-full border border-cat/50 bg-bg font-mono text-[0.625rem] font-semibold text-cat-fg">
                    {i + 1}
                  </span>
                  <p className="font-semibold text-fg">{step.title}</p>
                  <p className="mt-1">{step.description}</p>
                </li>
              ))}
            </ol>
          </CaseSection>

          <CaseSection id="challenges" n={8} title={s.challenges}>
            <div className="space-y-4">
              {cs.challenges.map((item, i) => (
                <div key={i} className="grid overflow-hidden rounded-2xl border border-line sm:grid-cols-2">
                  <div className="bg-surface p-5">
                    <p className="mb-1.5 label-caps text-red-600 dark:text-red-400">
                      {t.caseStudy.challenge}
                    </p>
                    <p className="text-fg">{item.challenge}</p>
                  </div>
                  <div className="border-t border-line bg-surface-strong p-5 sm:border-l sm:border-t-0">
                    <p className="mb-1.5 label-caps text-emerald-700 dark:text-emerald-400">
                      {t.caseStudy.solution}
                    </p>
                    <p className="text-fg">{item.solution}</p>
                  </div>
                </div>
              ))}
            </div>
          </CaseSection>

          <CaseSection id="screenshots" n={9} title={s.screenshots}>
            <div className="grid gap-4 sm:grid-cols-2">
              {cs.screenshots.map((shot, i) => (
                <figure key={i}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-bg-sunken">
                    {shot.src ? (
                      <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" className="size-full object-cover" />
                    ) : (
                      <div className="absolute inset-0 grid place-items-center border-2 border-dashed border-line-strong/70 text-fg-subtle">
                        <span className="flex flex-col items-center gap-2 text-xs">
                          <ImageIcon aria-hidden className="size-6" />
                          {t.caseStudy.screenshotPlaceholder}
                        </span>
                      </div>
                    )}
                  </div>
                  {shot.caption && <figcaption className="mt-2 text-sm text-fg-subtle">{shot.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </CaseSection>

          <CaseSection id="results" n={10} title={s.results}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-surface p-5">
                <h3 className="mb-3 font-semibold text-fg">{t.caseStudy.results}</h3>
                <CheckList items={cs.results} />
              </div>
              <div className="rounded-2xl border border-line bg-surface p-5">
                <h3 className="mb-3 font-semibold text-fg">{t.caseStudy.learnings}</h3>
                <CheckList items={cs.learnings} />
              </div>
            </div>
          </CaseSection>

          <CaseSection id="repository" n={11} title={s.repository}>
            <LinkPanel icon={GitHubIcon} href={project.links.github} label={t.caseStudy.viewRepository} unavailable={t.caseStudy.repositoryUnavailable} />
          </CaseSection>

          <CaseSection id="demo" n={12} title={s.demo}>
            <LinkPanel icon={MonitorPlay} href={project.links.demo} label={t.caseStudy.openDemo} unavailable={t.caseStudy.demoUnavailable} />
          </CaseSection>
        </div>
      </div>

      {/* Previous / next */}
      {(prev || next) && (
        <nav aria-label={t.caseStudy.moreProjects} className="container-page pb-24">
          <div className="grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
            {prev ? (
              <Link to={`/projects/${prev.slug}`} viewTransition className="group rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong">
                <span className="flex items-center gap-1.5 text-xs text-fg-muted">
                  <ArrowLeft aria-hidden className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
                  {t.caseStudy.previous}
                </span>
                <span className="mt-1.5 block font-semibold text-fg">{prev.title}</span>
              </Link>
            ) : (
              <span className="hidden sm:block" />
            )}
            {next && (
              <Link
                to={`/projects/${next.slug}`}
                viewTransition
                className="group rounded-2xl border border-line bg-surface p-5 text-right transition-colors hover:border-line-strong"
              >
                <span className="flex items-center justify-end gap-1.5 text-xs text-fg-muted">
                  {t.caseStudy.next}
                  <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-1.5 block font-semibold text-fg">{next.title}</span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </article>
  )
}

export default function ProjectDetailsPage() {
  const { slug } = useParams()
  const index = caseStudyProjects.findIndex((p) => p.slug === slug)
  if (index === -1) return <ProjectNotFound />
  // `key` resets scroll-spy state when moving between projects.
  return <CaseStudy key={slug} project={caseStudyProjects[index]} index={index} />
}
