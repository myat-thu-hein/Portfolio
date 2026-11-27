import { Cloud, GraduationCap, Server, Wifi } from 'lucide-react'
import type { JSX } from 'react'
import type { Project, ProjectCategory } from '@/types'
import { publicAsset, publicSrcSet } from '@/utils/assets'
import { cn } from '@/utils/cn'
import { categoryTheme } from '@/utils/projects'

/** Neutral line used to sketch UI in the generated covers */
function Bar({ className }: { className?: string }) {
  return <span className={cn('block h-1.5 rounded-full bg-fg/10', className)} />
}

function FullStackArt() {
  return (
    <div className="absolute inset-x-[12%] top-[16%] bottom-[-8%] rounded-t-xl border border-line bg-surface-strong shadow-lift">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="size-2 rounded-full bg-fg/15" />
        <span className="size-2 rounded-full bg-fg/15" />
        <span className="size-2 rounded-full bg-cat/60" />
        <span className="ml-3 h-3 w-1/3 rounded-full bg-fg/[0.06]" />
      </div>
      <div className="flex gap-3 p-3">
        <div className="w-1/5 space-y-2">
          <Bar className="w-full bg-cat/40" />
          <Bar className="w-4/5" />
          <Bar className="w-3/5" />
          <Bar className="w-4/5" />
        </div>
        <div className="flex-1 space-y-3">
          <Bar className="h-2.5 w-2/5 bg-fg/20" />
          <div className="grid grid-cols-3 gap-2">
            <span className="h-10 rounded-md border border-line bg-cat/10" />
            <span className="h-10 rounded-md border border-line bg-fg/[0.04]" />
            <span className="h-10 rounded-md border border-line bg-fg/[0.04]" />
          </div>
          <Bar className="w-full" />
          <Bar className="w-5/6" />
        </div>
      </div>
      <div className="absolute -right-4 bottom-[22%] w-2/5 rounded-lg border border-line bg-bg-elevated p-2.5 font-mono text-[0.5625rem] leading-relaxed text-fg-muted shadow-lift">
        <span className="text-cat-fg">GET</span> /api/items
        <br />
        <span className="text-emerald-700 dark:text-emerald-400">200</span> {'{ … }'}
      </div>
    </div>
  )
}

function UiUxArt() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-[6%]">
      <div className="h-[72%] w-[24%] rounded-2xl border border-line bg-surface-strong p-2 shadow-lift">
        <span className="mx-auto mb-2 block h-1 w-1/3 rounded-full bg-fg/15" />
        <span className="mb-2 block aspect-square w-full rounded-lg bg-cat/15" />
        <Bar className="mb-1.5 w-3/4 bg-fg/20" />
        <Bar className="mb-3 w-1/2" />
        <span className="block h-4 w-full rounded-md bg-cat/50" />
      </div>
      <div className="relative h-[56%] w-[40%] rounded-xl border border-dashed border-line-strong bg-surface p-3">
        <div className="grid h-full grid-cols-3 grid-rows-3 gap-2">
          <span className="col-span-3 rounded-md border border-line bg-fg/[0.04]" />
          <span className="col-span-2 row-span-2 rounded-md border border-line bg-cat/10" />
          <span className="rounded-md border border-line bg-fg/[0.04]" />
          <span className="rounded-md border border-line bg-fg/[0.04]" />
        </div>
        <div className="absolute -bottom-3 -right-3 flex gap-1 rounded-lg border border-line bg-bg-elevated p-1.5 shadow-soft">
          <span className="size-3 rounded bg-cat" />
          <span className="size-3 rounded bg-accent" />
          <span className="size-3 rounded bg-accent-2" />
          <span className="size-3 rounded bg-fg/20" />
        </div>
      </div>
    </div>
  )
}

function CloudArt() {
  return (
    <div className="absolute inset-0">
      <svg aria-hidden viewBox="0 0 400 250" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid meet">
        <g stroke="var(--cat)" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 5" fill="none">
          <path d="M200 92 L110 170" />
          <path d="M200 92 L200 178" />
          <path d="M200 92 L290 170" />
        </g>
      </svg>
      <div className="absolute left-1/2 top-[20%] grid size-16 -translate-x-1/2 place-items-center rounded-2xl border border-line bg-surface-strong text-cat-fg shadow-lift">
        <Cloud aria-hidden className="size-8" />
      </div>
      {['left-[22%]', 'left-1/2', 'left-[78%]'].map((pos, i) => (
        <div
          key={pos}
          className={cn(
            'absolute top-[64%] w-[18%] -translate-x-1/2 rounded-xl border border-line bg-surface-strong p-2 shadow-soft',
            pos,
          )}
        >
          <div className="flex items-center gap-1.5">
            <Server aria-hidden className="size-3 text-cat-fg" />
            <Bar className={cn('flex-1', i === 1 && 'bg-cat/40')} />
          </div>
          <Bar className="mt-1.5 w-2/3" />
        </div>
      ))}
    </div>
  )
}

function ItArt() {
  return (
    <div className="absolute inset-x-[12%] top-[18%] bottom-[14%] overflow-hidden rounded-xl border border-line bg-[#0a0f1c] shadow-lift">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
      </div>
      <div className="space-y-1.5 p-3 font-mono text-[0.625rem] leading-none text-slate-400">
        <p>
          <span className="text-emerald-400">$</span> ping 1.1.1.1
        </p>
        <p className="text-slate-400">64 bytes · time=12 ms</p>
        <p>
          <span className="text-emerald-400">$</span> nslookup example.com
        </p>
        <p className="text-slate-400">Address: 93.184.215.14</p>
        <p>
          <span className="text-emerald-400">$</span> <span className="inline-block h-2.5 w-1.5 translate-y-0.5 bg-emerald-400" />
        </p>
      </div>
      <div className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-emerald-400">
        <Wifi aria-hidden className="size-4" />
      </div>
    </div>
  )
}

function AcademicArt() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="grid size-20 place-items-center rounded-3xl border border-line bg-surface-strong text-cat-fg shadow-lift">
        <GraduationCap aria-hidden className="size-10" />
      </div>
    </div>
  )
}

const art: Record<ProjectCategory, () => JSX.Element> = {
  fullstack: FullStackArt,
  uiux: UiUxArt,
  cloud: CloudArt,
  it: ItArt,
  academic: AcademicArt,
}

interface ProjectCoverProps {
  project: Project
  className?: string
  /** Pass true for above-the-fold images */
  eager?: boolean
  /** Rendered width hint for the responsive thumbnail */
  sizes?: string
}

/** Project thumbnail — uses `project.thumbnail` if provided, otherwise a generated cover. */
export function ProjectCover({ project, className, eager, sizes = '(min-width: 1280px) 384px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw' }: ProjectCoverProps) {
  const primary = project.categories[0] ?? 'fullstack'

  if (project.thumbnail) {
    return (
      <img
        src={publicAsset(project.thumbnail)}
        srcSet={project.thumbnailSrcSet && publicSrcSet(project.thumbnailSrcSet)}
        sizes={project.thumbnailSrcSet ? sizes : undefined}
        width={640}
        height={400}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={cn('size-full object-cover', className)}
      />
    )
  }

  const Art = art[primary]
  return (
    <div aria-hidden className={cn(`cat-${categoryTheme(primary)}`, 'relative size-full overflow-hidden bg-bg-sunken', className)}>
      <div className="bg-grid absolute inset-0" />
      <div className="absolute -left-16 -top-16 size-56 rounded-full bg-cat/20 blur-3xl" />
      <div className="absolute -bottom-24 -right-10 size-56 rounded-full bg-accent-2/10 blur-3xl" />
      <Art />
    </div>
  )
}
