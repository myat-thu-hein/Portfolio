import {
  BookOpen,
  Brain,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  CalendarDays,
  GraduationCap,
  Languages,
  MapPin,
  MessageSquare,
  Puzzle,
  ScanSearch,
  Shuffle,
  Telescope,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { personalInfo } from '@/data/personalInfo'
import { strengths } from '@/data/strengths'
import { useProfile } from '@/hooks/useProfile'
import { useI18n } from '@/i18n/context'
import type { Strength } from '@/types'
import { sectionIndex } from '@/utils/content'
import { trackSpotlight } from '@/utils/scroll'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

const strengthIcons: Record<Strength['icon'], LucideIcon> = {
  puzzle: Puzzle,
  brain: Brain,
  shuffle: Shuffle,
  users: Users,
  message: MessageSquare,
  book: BookOpen,
  scan: ScanSearch,
  telescope: Telescope,
}

export function About() {
  const { t, l } = useI18n()
  const profile = useProfile()
  const { bio, name } = personalInfo

  const facts: { icon: LucideIcon; label: string; value: string; lang?: string }[] = [
    { icon: UserRound, label: t.about.fields.name, value: name, lang: 'en' },
    { icon: Building2, label: t.about.fields.university, value: profile.university },
    { icon: BookOpen, label: t.about.fields.degree, value: profile.degree },
    { icon: CalendarDays, label: t.about.fields.year, value: profile.academicYear },
    { icon: GraduationCap, label: t.about.fields.graduation, value: profile.graduationExpected },
    { icon: MapPin, label: t.about.fields.location, value: profile.location },
    { icon: BriefcaseBusiness, label: t.about.fields.seeking, value: profile.seeking },
    { icon: CalendarCheck, label: t.about.fields.availability, value: profile.availability },
    { icon: Languages, label: t.about.fields.languages, value: profile.languages },
  ]

  return (
    <Section id="about">
      <SectionHeading id="about" index={sectionIndex('about')} eyebrow={t.about.eyebrow} title={t.about.title} subtitle={t.about.subtitle} />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
        {/* Biography */}
        <Reveal className="space-y-5">
          {bio.map((paragraph, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? 'text-lg leading-relaxed text-fg sm:text-xl sm:leading-relaxed'
                  : 'text-base leading-relaxed text-fg-muted sm:text-[1.0625rem]'
              }
            >
              {l(paragraph)}
            </p>
          ))}
        </Reveal>

        {/* At a glance */}
        <Reveal delay={0.05}>
          <div className="overflow-hidden rounded-2xl border border-line bg-surface-strong shadow-soft">
            <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
              <h3 className="text-sm font-semibold text-fg">{t.about.infoTitle}</h3>
              <span aria-hidden className="flex gap-1.5">
                <span className="size-2 rounded-full bg-line-strong" />
                <span className="size-2 rounded-full bg-line-strong" />
                <span className="size-2 rounded-full bg-accent" />
              </span>
            </div>
            <dl className="divide-y divide-line">
              {facts.map(({ icon: Icon, label, value, lang }) => (
                <div key={label} className="flex items-start gap-3.5 px-5 py-3.5 sm:px-6">
                  <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-fg-subtle" />
                  <dt className="w-32 shrink-0 text-sm text-fg-muted sm:w-36">{label}</dt>
                  <dd lang={lang} className="min-w-0 flex-1 text-sm font-medium text-fg">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      {/* Strengths */}
      <div className="mt-16 lg:mt-20">
        <Reveal className="mb-6 flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">{t.about.strengthsTitle}</h3>
          <p className="max-w-md text-sm text-fg-muted sm:text-right">{t.about.strengthsSubtitle}</p>
        </Reveal>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((strength, i) => {
            const Icon = strengthIcons[strength.icon]
            return (
              <Reveal as="li" key={strength.id} delay={(i % 4) * 0.04}>
                <div
                  onPointerMove={trackSpotlight}
                  className="spotlight group flex h-full gap-3.5 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-line-strong"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-line bg-bg-sunken text-accent-fg transition-colors group-hover:border-accent/40 dark:bg-white/[0.03]">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <h4 className="text-[0.9375rem] font-semibold text-fg">{l(strength.title)}</h4>
                    <p className="mt-1 text-[0.8125rem] leading-relaxed text-fg-muted">{l(strength.description)}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
