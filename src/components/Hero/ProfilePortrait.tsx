import { CalendarClock, GraduationCap, MapPin } from 'lucide-react'
import { personalInfo } from '@/data/personalInfo'
import { useProfile } from '@/hooks/useProfile'
import { useI18n } from '@/i18n/context'
import { TechIcon } from '../ui/TechIcon'

/** Small stack badge on the portrait (real skills from the Skills section). */
const stack = ['React', 'Next.js', 'TypeScript', 'Figma']

export function ProfilePortrait() {
  const { t } = useI18n()
  const profile = useProfile()
  const { photo } = personalInfo

  return (
    <div className="relative mx-auto w-full max-w-[14.5rem] xs:max-w-[16rem] sm:max-w-[21rem] lg:max-w-[20.5rem] xl:max-w-[24rem]">
      {/* Orbit rings + glow (decorative) */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[46%] -z-10 size-[150%] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_22%,transparent),transparent_70%)]" />
        <div className="absolute inset-[12%] rounded-full border border-line" />
        <div className="absolute inset-[24%] rounded-full border border-dashed border-line/80" />
        <span className="absolute left-[12%] top-1/2 size-1.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_12px_2px_var(--glow)]" />
        <span className="absolute right-[24%] top-[30%] size-1 translate-x-1/2 rounded-full bg-accent-2" />
      </div>

      {/* Frame with a gradient hairline */}
      <div className="relative rounded-[2rem] bg-linear-to-b from-white/70 via-line to-accent/40 p-px shadow-lift dark:from-white/20 dark:via-white/[0.06] dark:to-accent/50">
        <div className="rounded-[calc(2rem-1px)] bg-bg-elevated p-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#28272d]">
            {/* Largest element on the page: high priority, not lazy. Preloaded in index.html. */}
            <picture>
              <source type="image/avif" srcSet={photo.sources.avif} sizes={photo.sizes} />
              <source type="image/webp" srcSet={photo.sources.webp} sizes={photo.sizes} />
              <img
                src={photo.fallback}
                srcSet={photo.sources.jpg}
                sizes={photo.sizes}
                width={photo.width}
                height={photo.height}
                alt={t.hero.photoAlt}
                fetchPriority="high"
                className="size-full object-cover"
              />
            </picture>
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-black/55 to-transparent" />
          </div>
        </div>
      </div>

      {/* Stack badge */}
      <div
        aria-hidden
        className="animate-float glass absolute -right-3 top-6 flex items-center gap-1 rounded-full border border-line p-1.5 shadow-soft sm:-right-8"
      >
        {stack.map((name) => (
          <span key={name} className="grid size-7 place-items-center rounded-full bg-bg-elevated/80 ring-1 ring-line">
            <TechIcon name={name} colored className="size-3.5" />
          </span>
        ))}
      </div>

      {/* Caption card */}
      <div className="absolute -inset-x-3 -bottom-9 rounded-2xl border border-line bg-bg-elevated/90 p-3.5 shadow-lift backdrop-blur-xl xs:-inset-x-2 sm:inset-x-5 dark:bg-[#0f1118]/85">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-linear-to-br from-accent-solid to-accent-solid-2 text-white shadow-[inset_0_1px_0_0_rgb(255_255_255/0.25)]">
            <GraduationCap aria-hidden className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold leading-snug text-fg">{profile.university}</p>
            <p className="text-xs text-fg-muted">
              {profile.major} · {profile.academicYear}
            </p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-2.5 text-xs text-fg-muted">
          <span className="inline-flex items-center gap-1.5">
            <CalendarClock aria-hidden className="size-3.5 text-accent-fg" />
            {profile.graduatingIn}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden className="size-3.5 text-accent-fg" />
            {profile.basedIn}
          </span>
        </div>
      </div>
    </div>
  )
}
