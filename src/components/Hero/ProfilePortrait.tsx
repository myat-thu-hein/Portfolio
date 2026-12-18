import { CalendarClock, GraduationCap, MapPin } from 'lucide-react'
import type { CSSProperties, RefObject } from 'react'
import { personalInfo } from '@/data/personalInfo'
import { useProfile } from '@/hooks/useProfile'
import { useI18n } from '@/i18n/context'
import { cn } from '@/utils/cn'
import { TechIcon } from '../ui/TechIcon'

interface FloatingChip {
  /** Technology name understood by <TechIcon> */
  name: string
  /** Position (and visibility) relative to the portrait frame */
  className: string
  delay: string
  /** Pointer-parallax depth in px (bigger = feels closer) */
  depth: number
  /** Colour for icons without a brand colour */
  iconClassName?: string
}

const chips: FloatingChip[] = [
  { name: 'React', className: 'grid -left-5 top-[12%] sm:-left-8', delay: '0s', depth: 18 },
  { name: 'TypeScript', className: 'hidden sm:grid -left-3 top-[46%] sm:-left-12', delay: '-2.5s', depth: 10 },
  { name: 'Figma', className: 'grid -left-4 bottom-[22%] sm:-left-7', delay: '-5s', depth: 24 },
  { name: 'Next.js', className: 'grid -right-5 top-[8%] sm:-right-8', delay: '-1.2s', depth: 14 },
  { name: 'PostgreSQL', className: 'hidden sm:grid -right-3 top-[40%] sm:-right-11', delay: '-3.8s', depth: 22 },
  { name: 'NestJS', className: 'grid -right-4 bottom-[26%] sm:-right-7', delay: '-6.2s', depth: 12 },
]

interface ProfilePortraitProps {
  /** The photo frame; the hero's 3D tokens orbit around it */
  frameRef?: RefObject<HTMLDivElement | null>
  /** 2D floating icons, shown only when the 3D layer is not available */
  showChips?: boolean
}

export function ProfilePortrait({ frameRef, showChips = true }: ProfilePortraitProps) {
  const { t } = useI18n()
  const profile = useProfile()
  const { photo } = personalInfo

  return (
    <div className="relative mx-auto w-full max-w-[17.5rem] sm:max-w-[21rem] lg:max-w-[20.5rem] xl:max-w-[24rem]">
      {/* Soft glow */}
      <div
        aria-hidden
        className="absolute -inset-8 rounded-[3rem] bg-linear-to-tr from-accent/25 via-transparent to-accent-2/25 blur-3xl dark:from-accent/30 dark:to-accent-2/25"
      />

      {/* Frame */}
      <div ref={frameRef} className="border-conic glass rounded-[2rem] border border-line/60 p-2 shadow-lift">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#28272d]">
          {/* Largest element on the page: high priority, not lazy, decoded normally. Preloaded in index.html. */}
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
          {/* Subtle vignette so the caption card reads well */}
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/45 to-transparent" />
        </div>

        {/* Caption card */}
        <div className="glass absolute inset-x-4 -bottom-10 rounded-2xl border border-line p-3.5 shadow-lift sm:inset-x-5">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/12 text-accent-fg ring-1 ring-accent/25">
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
              <CalendarClock aria-hidden className="size-3.5 text-accent-2-fg" />
              {profile.graduatingIn}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden className="size-3.5 text-accent-2-fg" />
              {profile.basedIn}
            </span>
          </div>
        </div>
      </div>

      {/* Floating technology icons (decorative; replaced by the 3D tokens once they load) */}
      {showChips && chips.map((chip) => (
        <span
          key={chip.name}
          aria-hidden
          className={cn(
            'animate-float pointer-parallax glass absolute size-11 place-items-center rounded-2xl border border-line shadow-soft sm:size-12',
            chip.className,
          )}
          style={{ animationDelay: chip.delay, '--depth': chip.depth } as CSSProperties}
        >
          <TechIcon name={chip.name} colored className={cn('size-5', chip.iconClassName)} />
        </span>
      ))}
    </div>
  )
}
