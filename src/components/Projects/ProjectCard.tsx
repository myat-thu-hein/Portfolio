import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { useTilt } from '@/hooks/useTilt'
import { useI18n } from '@/i18n/context'
import type { Project } from '@/types'
import { cn } from '@/utils/cn'
import { preloadProjectDetails, projectCoverTransition } from '@/utils/preload'
import { categoryTheme } from '@/utils/projects'
import { GitHubIcon } from '../ui/BrandIcons'
import { buttonStyles } from '../ui/buttonStyles'
import { ExternalLink } from '../ui/ExternalLink'
import { PlaceholderBadge } from '../ui/PlaceholderBadge'
import { Tag } from '../ui/Tag'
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
  const tilt = useTilt<HTMLElement>()
  // Clicking the image opens the live demo (or the case study / repository when there is no demo).
  const coverHref = links.demo ?? (caseStudy ? undefined : links.github)

  const cover = <ProjectCover project={project} className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]" />
  const coverClass = 'relative block aspect-[16/10] overflow-hidden border-b border-line bg-bg-sunken'

  return (
    <article
      {...tilt}
      onPointerEnter={caseStudy ? preloadProjectDetails : undefined}
      className={cn(
        `cat-${categoryTheme(primary)}`,
        'tilt-card border-glow group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface hover:border-cat/35 hover:shadow-lift',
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
        <div className={coverClass}>{cover}</div>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 lang="en" className="text-xl font-semibold tracking-tight text-fg">
              {project.title}
            </h3>
            {project.tagline && <p className="mt-1 text-sm font-medium text-cat-fg">{l(project.tagline)}</p>}
          </div>
          {project.isPlaceholder && <PlaceholderBadge />}
        </div>

        {/* What I built (from the CV) */}
        <p className="sr-only">{t.projects.highlights}</p>
        <ul className="mt-4 space-y-2.5">
          {project.highlights.map((point, i) => (
            <li key={i} className="flex gap-3 text-[0.9375rem] leading-relaxed text-fg-muted">
              <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-cat shadow-[0_0_10px_var(--cat)]" />
              <span>{l(point)}</span>
            </li>
          ))}
        </ul>

        {project.technologies.length > 0 && (
          <div className="mt-5">
            <p className="sr-only">{t.projects.technologies}</p>
            <ul className="flex flex-wrap gap-1.5">
              {shownTech.map((tech, i) => (
                <Tag
                  key={tech}
                  as="li"
                  lang="en"
                  style={{ '--i': i } as CSSProperties}
                  className="transition-[translate,border-color,color] duration-300 [transition-delay:calc(var(--i)*35ms)] group-hover:-translate-y-0.5 group-hover:border-cat/40 group-hover:text-fg"
                >
                  <TechIcon name={tech} className="size-3" />
                  {tech}
                </Tag>
              ))}
              {hiddenTech.length > 0 && (
                <Tag as="li" lang="en" className="border-dashed text-fg-subtle">
                  <span aria-hidden title={hiddenTech.join(', ')}>
                    +{hiddenTech.length}
                  </span>
                  <span className="sr-only">{hiddenTech.join(', ')}</span>
                </Tag>
              )}
            </ul>
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-7">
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
