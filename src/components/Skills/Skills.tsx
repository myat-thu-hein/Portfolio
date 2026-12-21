import {
  BrainCircuit,
  CodeXml,
  Database,
  FileCode2,
  Lightbulb,
  MonitorSmartphone,
  PenTool,
  Server,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { skillCategories } from '@/data/skills'
import { useI18n } from '@/i18n/context'
import type { SkillCategory, SkillCategoryId, SkillGroup } from '@/types'
import { cn } from '@/utils/cn'
import { sectionIndex } from '@/utils/content'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { TechIcon } from '../ui/TechIcon'
import { brandIcons } from '../ui/techIcons'

const categoryIcons: Record<SkillCategoryId, LucideIcon> = {
  fullstack: CodeXml,
  uiux: PenTool,
}

const groupIcons: Record<SkillGroup['label'], LucideIcon> = {
  languages: FileCode2,
  frontend: MonitorSmartphone,
  backend: Server,
  database: Database,
  ai: BrainCircuit,
  tools: Wrench,
  practices: Lightbulb,
  designTools: PenTool,
}

const cardClass = 'card relative h-full overflow-hidden rounded-3xl p-6 transition-colors duration-300 hover:border-cat/35 sm:p-7'

function CategoryIntro({ category }: { category: SkillCategory }) {
  const { l } = useI18n()
  const Icon = categoryIcons[category.id]
  return (
    <>
      <span className="grid size-12 place-items-center rounded-2xl bg-cat/12 text-cat-fg ring-1 ring-cat/25">
        <Icon aria-hidden className="size-[1.35rem]" />
      </span>
      <h3 id={`skills-${category.id}-title`} className="mt-5 text-xl font-semibold tracking-tight text-fg sm:text-2xl">
        {l(category.title)}
      </h3>
      <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-fg-muted">{l(category.description)}</p>
    </>
  )
}

function GroupBlock({ group, compact = false }: { group: SkillGroup; compact?: boolean }) {
  const { t } = useI18n()
  const Icon = groupIcons[group.label]
  return (
    <>
      <h4 className={cn('flex items-center gap-2.5 font-semibold text-fg', compact ? 'text-sm' : 'text-base')}>
        <span className="grid size-8 place-items-center rounded-xl border border-line bg-bg-sunken text-cat-fg dark:bg-white/[0.03]">
          <Icon aria-hidden className="size-4" />
        </span>
        {t.skills.groups[group.label]}
      </h4>
      <ul className="mt-4 flex flex-wrap gap-1.5">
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
    </>
  )
}

/** A category with several groups: intro card + one card per group (bento grid). */
function BentoCategory({ category }: { category: SkillCategory }) {
  // Brand marks of this category's technologies (decorative; the names are listed in the group cards).
  // One mark per logo: "Vercel" and "Vercel AI SDK" share an icon.
  const seen = new Set<unknown>()
  const marks = category.groups
    .flatMap((g) => g.skills.map((s) => s.name))
    .filter((name) => brandIcons[name] && !seen.has(brandIcons[name]) && seen.add(brandIcons[name]))
  // The intro card spans the rows of group cards beside it (two group cards per row on large screens)
  const introRows = category.groups.length > 4 ? 'lg:row-span-3' : 'lg:row-span-2'

  return (
    <article
      id={`skills-${category.id}`}
      aria-labelledby={`skills-${category.id}-title`}
      className={cn(`cat-${category.theme}`, 'grid scroll-mt-24 grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5')}
    >
      <Reveal className={cn('md:col-span-2 lg:col-span-4', introRows)}>
        <div className={cn(cardClass, 'flex flex-col')}>
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-cat/15 blur-3xl" />
          <div aria-hidden className="absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-cat/60 to-transparent" />
          <div className="relative">
            <CategoryIntro category={category} />
          </div>
          <ul aria-hidden className="relative mt-8 flex flex-wrap gap-2 pt-2 lg:mt-auto">
            {marks.map((name) => (
              <li key={name} className="grid size-10 place-items-center rounded-xl border border-line bg-bg-elevated/70 dark:bg-white/[0.03]">
                <TechIcon name={name} className="size-[1.05rem] text-fg-muted" />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
      {category.groups.map((group, i) => (
        <Reveal key={group.label} delay={0.05 + i * 0.06} className="lg:col-span-4">
          <div className={cardClass}>
            <GroupBlock group={group} />
          </div>
        </Reveal>
      ))}
    </article>
  )
}

/** A category with one or two groups: a single wide card. */
function WideCategory({ category }: { category: SkillCategory }) {
  return (
    <Reveal>
      <article
        id={`skills-${category.id}`}
        aria-labelledby={`skills-${category.id}-title`}
        className={cn(`cat-${category.theme}`, cardClass, 'grid scroll-mt-24 grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12')}
      >
        <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 size-64 rounded-full bg-cat/12 blur-3xl" />
        <div aria-hidden className="absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-cat/60 to-transparent" />
        <div className="relative">
          <CategoryIntro category={category} />
        </div>
        <div className="relative grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-8">
          {category.groups.map((group) => (
            <div key={group.label}>
              <GroupBlock group={group} compact />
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
      <div className="space-y-4 lg:space-y-5">
        {skillCategories.map((category) =>
          category.groups.length > 2 ? (
            <BentoCategory key={category.id} category={category} />
          ) : (
            <WideCategory key={category.id} category={category} />
          ),
        )}
      </div>
    </Section>
  )
}
