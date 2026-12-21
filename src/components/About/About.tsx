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
import { sectionIndex, visibleCertifications, visibleProjects } from '@/utils/content'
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
  const { t, l, n } = useI18n()
  const profile = useProfile()
  const { bio, name, expectedGraduation, languages } = personalInfo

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

  // Every number is counted from the data files, so it stays correct when they change.
  const stats = [
    { value: n(visibleProjects.length), label: t.about.stats.projects },
    { value: n(visibleCertifications.length), label: t.about.stats.certifications },
    { value: n(expectedGraduation), label: t.about.stats.graduation },
    { value: n(languages.length), label: t.about.stats.languages },
  ].filter((_, i) => i !== 1 || visibleCertifications.length > 0)

  return (
    <Section id="about">
      <SectionHeading id="about" index={sectionIndex('about')} eyebrow={t.about.eyebrow} title={t.about.title} subtitle={t.about.subtitle} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Biography + numbers */}
        <Reveal className="lg:col-span-7">
          <div className="card relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-8">
            <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-accent/10 blur-3xl" />
            <div className="relative space-y-5">
              {bio.map((paragraph, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? 'text-xl font-medium leading-snug tracking-tight text-fg sm:text-2xl sm:leading-snug'
                      : 'text-base leading-relaxed text-fg-muted sm:text-[1.0625rem]'
                  }
                >
                  {l(paragraph)}
                </p>
              ))}
            </div>
            <dl className="relative mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4 lg:mt-auto">
              {stats.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse justify-end gap-1 bg-bg-elevated px-4 py-4 dark:bg-[#0b0d13]">
                  <dt className="text-xs leading-snug text-fg-muted">{label}</dt>
                  <dd className="text-gradient text-2xl font-semibold tracking-tight sm:text-[1.75rem]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        {/* At a glance */}
        <Reveal delay={0.06} className="lg:col-span-5">
          <div className="card h-full overflow-hidden rounded-3xl">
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
                <div key={label} className="flex items-start gap-3.5 px-5 py-3 sm:px-6">
                  <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-fg/80" />
                  <dt className="w-28 shrink-0 text-[0.8125rem] text-fg-muted sm:w-36">{label}</dt>
                  <dd lang={lang} className="min-w-0 flex-1 text-[0.8125rem] font-medium text-fg">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      {/* Strengths */}
      <div className="mt-20 lg:mt-24">
        <Reveal className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="text-2xl font-semibold tracking-tight text-fg sm:text-[1.75rem]">{t.about.strengthsTitle}</h3>
          <p className="max-w-md text-sm text-fg-muted sm:text-right">{t.about.strengthsSubtitle}</p>
        </Reveal>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {strengths.map((strength, i) => {
            const Icon = strengthIcons[strength.icon]
            return (
              <Reveal as="li" key={strength.id} delay={(i % 4) * 0.05}>
                <div className="card hover-lift group h-full rounded-2xl p-5 hover:border-line-strong">
                  <span className="grid size-10 place-items-center rounded-xl bg-accent/10 text-accent-fg ring-1 ring-accent/20 transition-colors group-hover:bg-accent/15">
                    <Icon aria-hidden className="size-[1.125rem]" />
                  </span>
                  <h4 className="mt-4 text-[0.9375rem] font-semibold text-fg">{l(strength.title)}</h4>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-fg-muted">{l(strength.description)}</p>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
