import { Cloud, CodeXml, PenTool, Wrench, type LucideIcon } from 'lucide-react'
import { skillCategories } from '@/data/skills'
import { useI18n } from '@/i18n/context'
import type { SkillCategory, SkillCategoryId } from '@/types'
import { cn } from '@/utils/cn'
import { sectionIndex } from '@/utils/content'
import { trackSpotlight } from '@/utils/scroll'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { TechIcon } from '../ui/TechIcon'

const skillIcons: Record<SkillCategoryId, LucideIcon> = {
  fullstack: CodeXml,
  uiux: PenTool,
  it: Wrench,
  cloud: Cloud,
}

/** "Currently learning" pill. */
function LearningBadge({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-dashed border-cat/50 bg-cat/[0.07] px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-cat-fg',
        className,
      )}
    >
      <span aria-hidden className="relative flex size-1.5">
        <span className="animate-ping-slow absolute inline-flex size-full rounded-full bg-cat" />
        <span className="relative inline-flex size-1.5 rounded-full bg-cat" />
      </span>
      {label}
    </span>
  )
}

function SkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const { t, l } = useI18n()
  const Icon = skillIcons[category.id]

  return (
    <Reveal as="li" delay={(index % 2) * 0.08} className="h-full">
      <article
        id={`skills-${category.id}`}
        aria-labelledby={`skills-${category.id}-title`}
        onPointerMove={trackSpotlight}
        className={cn(
          `cat-${category.theme}`,
          'spotlight group relative flex h-full scroll-mt-24 flex-col overflow-hidden rounded-3xl border bg-surface p-6 transition-colors duration-300 sm:p-7',
          category.learning ? 'border-dashed border-cat/40 hover:border-cat/60' : 'border-line hover:border-cat/35',
        )}
      >
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-cat/10 blur-3xl" />
        <div aria-hidden className="absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-cat/60 to-transparent" />

        <header className="relative flex items-start gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-cat/12 text-cat-fg ring-1 ring-cat/25">
            <Icon aria-hidden className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <h3 id={`skills-${category.id}-title`} className="text-lg font-semibold tracking-tight text-fg sm:text-xl">
                {l(category.title)}
              </h3>
              {category.learning && <LearningBadge label={t.skills.learning} />}
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{l(category.description)}</p>
          </div>
        </header>

        <div className="relative mt-6 space-y-4">
          {category.groups.map((group) => (
            <div key={group.label}>
              <h4 className="label-caps mb-2 text-fg-subtle">{t.skills.groups[group.label]}</h4>
              <ul className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    lang="en"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg-sunken/70 px-2.5 py-1.5 text-[0.8125rem] font-medium text-fg transition-colors hover:border-cat/45 hover:bg-cat/[0.06] dark:bg-white/[0.025]"
                  >
                    <TechIcon name={skill.name} className="text-cat-fg" />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </article>
    </Reveal>
  )
}

export function Skills() {
  const { t } = useI18n()

  return (
    <Section id="skills">
      <SectionHeading id="skills" index={sectionIndex('skills')} eyebrow={t.skills.eyebrow} title={t.skills.title} subtitle={t.skills.subtitle} />
      <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
        {skillCategories.map((category, i) => (
          <SkillCard key={category.id} category={category} index={i} />
        ))}
      </ul>
    </Section>
  )
}
