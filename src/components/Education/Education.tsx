import { useRef } from 'react'
import { ArrowUpRight, Check, GraduationCap, MapPin } from 'lucide-react'
import { academicYearLabel } from '@/hooks/useProfile'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { useI18n } from '@/i18n/context'
import type { EducationEntry } from '@/types'
import { cn } from '@/utils/cn'
import { education } from '@/data/education'
import { sectionIndex } from '@/utils/content'
import { format } from '@/utils/localize'
import { ExternalLink } from '../ui/ExternalLink'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

function DegreeProgress({ entry }: { entry: EducationEntry }) {
  const { t, n } = useI18n()
  const total = entry.totalYears ?? 4
  const steps = [
    ...Array.from({ length: total }, (_, i) => ({ key: `y${i + 1}`, label: format(t.education.yearN, { n: n(i + 1) }), position: i + 1 })),
    { key: 'grad', label: t.education.graduationMilestone, position: total + 1 },
  ]
  // A completed degree marks every step (graduation included) as done.
  const current = entry.status === 'completed' ? steps.length + 1 : (entry.currentYear ?? 1)
  // The track runs between the centres of the first and last step markers.
  const inset = `${50 / steps.length}%`
  const fill = Math.min(100, Math.max(0, ((current - 1) / (steps.length - 1)) * 100))

  return (
    <div className="mt-8">
      <p className="mb-4 label-caps text-fg-subtle">{t.education.progress}</p>
      <div className="relative">
        <div aria-hidden className="absolute top-[0.6875rem] h-0.5 rounded-full bg-line" style={{ left: inset, right: inset }}>
          <div className="h-full rounded-full bg-linear-to-r from-accent to-accent-2" style={{ width: `${fill}%` }} />
        </div>
        <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
          {steps.map((step) => {
            const done = step.position < current
            const isCurrent = step.position === current
            const isGraduation = step.key === 'grad'
            return (
              <li key={step.key} aria-current={isCurrent ? 'step' : undefined} className="flex flex-col items-center text-center">
                <span
                  aria-hidden
                  className={cn(
                    'relative grid size-6 place-items-center rounded-full border-2',
                    done && 'border-accent bg-accent text-white',
                    isCurrent && 'border-accent bg-bg-elevated',
                    !done && !isCurrent && 'border-line-strong bg-bg-elevated',
                  )}
                >
                  {done && <Check className="size-3.5" strokeWidth={3} />}
                  {isCurrent && (
                    <>
                      <span className="animate-ping-slow absolute inset-0 rounded-full bg-accent/40" />
                      <span className="size-2 rounded-full bg-accent" />
                    </>
                  )}
                  {isGraduation && !done && !isCurrent && <GraduationCap className="size-3 text-fg-subtle" />}
                </span>
                <span className={cn('mt-2.5 text-xs font-medium sm:text-sm', isCurrent ? 'text-fg' : 'text-fg-muted')}>{step.label}</span>
                {done && <span className="sr-only">({t.education.status.completed})</span>}
                {isCurrent && <span className="mt-0.5 text-[0.6875rem] font-semibold text-accent-fg">{t.education.current}</span>}
                {isGraduation && <span className="mt-0.5 font-mono text-[0.6875rem] text-fg-subtle">{entry.expectedGraduation}</span>}
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}

export function Education() {
  const { t, l } = useI18n()
  const timelineRef = useRef<HTMLOListElement>(null)
  useScrollProgress(timelineRef)

  return (
    <Section id="education">
      <SectionHeading id="education" index={sectionIndex('education')} eyebrow={t.education.eyebrow} title={t.education.title} subtitle={t.education.subtitle} />

      <ol ref={timelineRef} className="space-y-12">
        {education.map((entry, entryIndex) => (
          <li key={entryIndex} className="relative pl-12 sm:pl-16">
            {/* Timeline rail: fills in as you scroll (--progress from useScrollProgress), with a glowing head */}
            <div aria-hidden className="absolute bottom-0 left-[1.1875rem] top-12 w-px bg-line sm:left-[1.4375rem]">
              <div className="h-full origin-top scale-y-[var(--progress,1)] bg-linear-to-b from-accent via-accent-2 to-accent/30" />
              <div
                className="absolute left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-2 shadow-[0_0_12px_2px_var(--accent-2)] transition-opacity"
                style={{ top: 'calc(var(--progress, 1) * 100%)' }}
              />
            </div>
            <div
              aria-hidden
              className="absolute left-0 top-0 grid size-10 place-items-center rounded-2xl border border-accent/40 bg-surface-strong text-accent-fg shadow-[0_0_0_6px_var(--bg)] sm:size-12"
            >
              <GraduationCap className="size-5 sm:size-6" />
            </div>

            <Reveal>
              <article className="border-gradient overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-soft sm:p-8">
                <div aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full bg-accent/10 blur-3xl" />
                <div className="relative flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/[0.08] px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      <span className="size-1.5 rounded-full bg-emerald-500" />
                      {t.education.status[entry.status]}
                    </p>
                    <h3 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{l(entry.institution)}</h3>
                    <p className="mt-1.5 text-lg text-fg-muted">{l(entry.degree)}</p>
                    {entry.location && (
                      <p className="mt-2 flex items-center gap-1.5 text-sm text-fg-subtle">
                        <MapPin aria-hidden className="size-3.5" />
                        {l(entry.location)}
                      </p>
                    )}
                  </div>
                  <div className="shrink-0 rounded-2xl border border-line bg-bg-sunken/60 px-5 py-4 md:text-right dark:bg-white/[0.02]">
                    <p className="text-xs text-fg-muted">{t.education.graduation}</p>
                    <p className="mt-0.5 font-mono text-3xl font-semibold tabular-nums text-fg">{entry.expectedGraduation}</p>
                  </div>
                </div>

                <dl className="relative mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
                  {[
                    { label: t.education.degree, value: l(entry.degree) },
                    { label: t.education.statusLabel, value: t.education.status[entry.status] },
                    { label: t.education.year, value: entry.currentYear ? academicYearLabel(t, entry.currentYear) : '—' },
                    { label: t.education.graduation, value: entry.expectedGraduation },
                  ].map((row) => (
                    <div key={row.label} className="bg-surface-strong px-4 py-3.5">
                      <dt className="text-xs text-fg-muted">{row.label}</dt>
                      <dd className="mt-1 text-sm font-semibold text-fg">{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="relative">
                  <DegreeProgress entry={entry} />
                </div>

                {entry.website && (
                  <ExternalLink
                    href={entry.website}
                    className="relative mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent-fg hover:underline"
                  >
                    {t.education.visitWebsite}
                    <ArrowUpRight aria-hidden className="size-4" />
                  </ExternalLink>
                )}
              </article>
            </Reveal>

          </li>
        ))}
      </ol>
    </Section>
  )
}
