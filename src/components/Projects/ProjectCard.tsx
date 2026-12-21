import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { useId, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '@/i18n/context'
import type { Project } from '@/types'
import { cn } from '@/utils/cn'
import { preloadProjectDetails, projectCoverTransition } from '@/utils/preload'
import { categoryTheme } from '@/utils/projects'
import { trackSpotlight } from '@/utils/scroll'
import { GitHubIcon } from '../ui/BrandIcons'
import { buttonStyles } from '../ui/buttonStyles'
import { ExternalLink } from '../ui/ExternalLink'
import { PlaceholderBadge } from '../ui/PlaceholderBadge'
import { TechIcon } from '../ui/TechIcon'
import { ProjectCover } from './ProjectCover'

const MAX_TECH = 6

export function ProjectCard({ project }: { project: Project }) {
  const { t, l } = useI18n()
  const { links, caseStudy } = project
  const primary = project.categories[0] ?? 'fullstack'
  const caseStudyHref = `/projects/${project.slug}`
  const shownTech = project.technologies.slice(0, MAX_TECH)
  const hiddenTech = project.technologies.slice(MAX_TECH)
  const [open, setOpen] = useState(false)
  const panelId = useId()
  // Clicking the image opens the live demo (or the case study / repository when there is no demo).
  const coverHref = links.demo ?? (caseStudy ? undefined : links.github)

  const cover = (
    <>
      <ProjectCover project={project} sizes="(min-width: 1184px) 560px, (min-width: 768px) 46vw, 100vw" className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.035]" />
      <span aria-hidden className="absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
      {coverHref && (
        <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white text-zinc-900 opacity-0 shadow-lg transition-[opacity,translate] duration-300 group-hover:opacity-100 sm:translate-y-1 sm:group-hover:translate-y-0">
          <ArrowUpRight className="size-4" />
        </span>
      )}
    </>
  )
  const coverClass = 'relative block aspect-[16/10] overflow-hidden rounded-[1.15rem] border border-line bg-bg-sunken'

  return (
    <article
      onPointerEnter={caseStudy ? preloadProjectDetails : undefined}
      onPointerMove={trackSpotlight}
      className={cn(
        `cat-${categoryTheme(primary)}`,
        'card hover-lift border-glow group flex h-full flex-col rounded-[1.6rem] p-2 hover:border-cat/30 hover:shadow-lift',
      )}
    >
      {/* The cover repeats a link that is also available as a labelled button below, so it is hidden from assistive tech. */}
      {coverHref ? (
        <a href={coverHref} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden className={coverClass}>
          {cover}
        </a>
      ) : caseStudy ? (
        <Link
          to={caseStudyHref}
          viewTransition
          tabIndex={-1}
          aria-hidden
          className={coverClass}
          style={{ viewTransitionName: projectCoverTransition(project.slug) } as CSSProperties}
        >
          {cover}
        </Link>
      ) : (
        <div aria-hidden className={coverClass}>
          {cover}
        </div>
      )}

      <div className="flex flex-1 flex-col px-4 pb-4 pt-5 sm:px-5 sm:pb-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 lang="en" className="text-xl font-semibold tracking-tight text-fg sm:text-[1.375rem]">
              {project.title}
            </h3>
            {project.tagline && <p className="mt-1 text-sm font-medium text-cat-fg">{l(project.tagline)}</p>}
          </div>
          {project.isPlaceholder && <PlaceholderBadge />}
        </div>

        <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-muted">{l(project.summary)}</p>

        {project.technologies.length > 0 && (
          <div className="mt-5">
            <p className="sr-only">{t.projects.technologies}</p>
            <ul className="flex flex-wrap gap-1.5">
              {shownTech.map((tech) => (
                <li
                  key={tech}
                  lang="en"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-sunken/70 px-2.5 py-1 text-xs font-medium text-fg-muted transition-colors group-hover:border-cat/25 dark:bg-white/[0.03]"
                >
                  <TechIcon name={tech} className="size-3 text-cat-fg" />
                  {tech}
                </li>
              ))}
              {hiddenTech.length > 0 && (
                <li lang="en" className="inline-flex items-center rounded-full border border-dashed border-line px-2.5 py-1 text-xs font-medium text-fg-subtle">
                  <span aria-hidden title={hiddenTech.join(', ')}>
                    +{hiddenTech.length}
                  </span>
                  <span className="sr-only">{hiddenTech.join(', ')}</span>
                </li>
              )}
            </ul>
          </div>
        )}

        {/* What I built (from the CV), folded away to keep the cards calm */}
        {project.highlights.length > 0 && (
          <div className="mt-5 border-t border-line pt-1">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((v) => !v)}
              className="group/toggle flex w-full items-center justify-between gap-3 rounded-lg py-2.5 text-left text-sm font-medium text-fg transition-colors hover:text-cat-fg"
            >
              {t.projects.highlights}
              <span className="grid size-7 place-items-center rounded-full border border-line transition-colors group-hover/toggle:border-cat/40">
                <ChevronDown aria-hidden className={cn('size-4 transition-transform duration-300', open && 'rotate-180')} />
              </span>
            </button>
            <div
              id={panelId}
              inert={!open}
              className={cn('grid transition-[grid-template-rows,opacity] duration-300 ease-out', open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}
            >
              <ul className="space-y-2.5 overflow-hidden">
                {project.highlights.map((point, i) => (
                  <li key={i} className={cn('flex gap-3 text-sm leading-relaxed text-fg-muted', i === project.highlights.length - 1 && 'pb-2')}>
                    <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-cat" />
                    <span>{l(point)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          {links.github && (
            <ExternalLink href={links.github} className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
              <GitHubIcon className="size-4" />
              {t.projects.github}
              <span className="sr-only">: {project.title}</span>
            </ExternalLink>
          )}
          {links.demo && (
            <ExternalLink href={links.demo} className={buttonStyles({ variant: 'primary', size: 'sm' })}>
              {t.projects.liveDemo}
              <span className="sr-only">: {project.title}</span>
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </ExternalLink>
          )}
          {caseStudy && (
            <Link to={caseStudyHref} viewTransition onFocus={preloadProjectDetails} className={buttonStyles({ variant: 'ghost', size: 'sm' })}>
              {t.projects.viewDetails}
              <span className="sr-only">: {project.title}</span>
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
