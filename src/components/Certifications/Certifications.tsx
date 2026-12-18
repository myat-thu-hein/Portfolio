import { Award, BadgeCheck, ExternalLink as ExternalLinkIcon } from 'lucide-react'
import { useTilt } from '@/hooks/useTilt'
import { useI18n } from '@/i18n/context'
import type { Certification } from '@/types'
import { publicAsset } from '@/utils/assets'
import { cn } from '@/utils/cn'
import { sectionIndex, visibleCertifications } from '@/utils/content'
import { buttonStyles } from '../ui/buttonStyles'
import { ExternalLink } from '../ui/ExternalLink'
import { PlaceholderBadge } from '../ui/PlaceholderBadge'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

function CertificationCard({ cert, wide }: { cert: Certification; wide: boolean }) {
  const { t } = useI18n()
  const tilt = useTilt<HTMLElement>(3.5)
  return (
    <article
      {...tilt}
      className={cn(
        'tilt-card border-glow group grid h-full overflow-hidden rounded-3xl border bg-surface hover:border-accent/35 hover:shadow-lift',
        cert.isPlaceholder ? 'border-dashed border-line-strong' : 'border-line',
        wide && 'md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]',
      )}
    >
      {/* Certificate picture when there is one; otherwise a slim decorative band with the issuer. */}
      <div
        className={cn(
          'relative overflow-hidden border-line bg-bg-sunken',
          cert.image ? 'aspect-[4/3]' : 'aspect-[5/2]',
          wide ? 'border-b md:aspect-auto md:border-b-0 md:border-r' : 'border-b',
        )}
      >
        {cert.image ? (
          <img
            src={publicAsset(cert.image)}
            alt={`${cert.title} — ${cert.issuer}`}
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div aria-hidden className="absolute inset-0 grid place-items-center">
            <div className="bg-grid absolute inset-0" />
            <div className="absolute -right-10 -top-12 size-40 rounded-full bg-amber-500/10 blur-2xl" />
            <div className="relative flex flex-col items-center gap-2.5 text-fg-subtle">
              <span className="grid size-12 place-items-center rounded-2xl border border-line bg-surface-strong text-amber-500 shadow-soft">
                <Award className="size-6" />
              </span>
              <span className="text-xs font-medium">{cert.issuer}</span>
            </div>
          </div>
        )}
        {cert.isPlaceholder && <PlaceholderBadge className="glass absolute left-4 top-4" />}
      </div>

      {/* Name and issuer, then the optional credential link / ID pinned to the bottom so cards in a row line up. */}
      <div className={cn('flex flex-col p-6 sm:p-7', wide && 'md:justify-center')}>
        <h3 className="text-lg font-semibold leading-snug tracking-tight text-fg sm:text-xl">{cert.title}</h3>
        <p className="mt-2.5 flex items-center gap-1.5 text-sm font-medium text-accent-fg">
          <BadgeCheck aria-hidden className="size-4 shrink-0" />
          <span className="sr-only">{t.certifications.issuedBy}: </span>
          {cert.issuer}
        </p>

        {(cert.credentialUrl || cert.credentialId) && (
          <div className={wide ? 'mt-6' : 'mt-auto pt-6'}>
            <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
              {cert.credentialUrl && (
                <ExternalLink href={cert.credentialUrl} className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
                  {t.certifications.viewCredential}
                  <ExternalLinkIcon aria-hidden className="size-3.5" />
                </ExternalLink>
              )}
              {cert.credentialId && (
                <span className="font-mono text-xs text-fg-subtle">
                  {t.certifications.credentialId}: {cert.credentialId}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

export function Certifications() {
  const { t } = useI18n()
  const single = visibleCertifications.length === 1

  return (
    <Section id="certifications">
      <SectionHeading
        id="certifications"
        index={sectionIndex('certifications')}
        eyebrow={t.certifications.eyebrow}
        title={t.certifications.title}
        subtitle={t.certifications.subtitle}
      />
      <ul className={cn('grid grid-cols-1 gap-6', single ? 'max-w-4xl' : 'sm:grid-cols-2 lg:grid-cols-3')}>
        {visibleCertifications.map((cert, i) => (
          <Reveal
            as="li"
            key={`${cert.title}-${i}`}
            delay={(i % 3) * 0.06}
            // Two columns on tablets: an odd last card sits centred under the others
            className="sm:last:odd:col-span-2 sm:last:odd:mx-auto sm:last:odd:w-[calc(50%-0.75rem)] lg:last:odd:col-span-1 lg:last:odd:w-auto"
          >
            <CertificationCard cert={cert} wide={single} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
