import { ParticleWave } from './ParticleWave'

/**
 * Hero backdrop: a faint grid, two soft aurora glows and a calm particle wave along the
 * bottom edge. Everything here is decorative.
 */
export function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(70%_60%_at_50%_30%,#000,transparent)]" />

      {/* Aurora */}
      <div className="animate-drift absolute -left-[12%] -top-[22%] h-[38rem] w-[46rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_30%,transparent),transparent)] blur-2xl dark:bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_38%,transparent),transparent)]" />
      <div
        className="animate-drift absolute -right-[14%] top-[8%] h-[34rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent-2)_20%,transparent),transparent)] blur-2xl dark:bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent-2)_22%,transparent),transparent)]"
        style={{ animationDelay: '-11s', animationDirection: 'alternate-reverse' }}
      />

      {/* Particle wave */}
      <ParticleWave className="absolute inset-x-0 bottom-0 h-[30%] w-full [mask-image:linear-gradient(to_bottom,transparent,#000_45%,#000_80%,transparent)] sm:h-[34%]" />

      <div className="absolute inset-x-0 bottom-0 h-12 bg-linear-to-b from-transparent to-bg" />
    </div>
  )
}
