import { useI18n } from '@/i18n/context'
import { cn } from '@/utils/cn'
import { sectionIndex, visibleProjects } from '@/utils/content'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  const { t } = useI18n()

  return (
    <Section id="projects">
      <SectionHeading id="projects" index={sectionIndex('projects')} eyebrow={t.projects.eyebrow} title={t.projects.title} subtitle={t.projects.subtitle} />
      {/* Three per row on desktop (two when there are only 2 or 4). On tablets, an odd last card is centred. */}
      <ul className={cn('grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6', visibleProjects.length % 3 === 0 && 'lg:grid-cols-3')}>
        {visibleProjects.map((project, i) => {
          const centred = i === visibleProjects.length - 1 && visibleProjects.length % 2 === 1
          return (
            <Reveal
              as="li"
              key={project.slug}
              delay={(i % 3) * 0.08}
              className={cn('h-full', centred && 'md:col-span-2 md:mx-auto md:w-[calc(50%-0.625rem)] lg:col-span-1 lg:mx-0 lg:w-auto')}
            >
              <ProjectCard project={project} />
            </Reveal>
          )
        })}
      </ul>
    </Section>
  )
}
