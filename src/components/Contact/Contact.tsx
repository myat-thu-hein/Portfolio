import { ArrowUpRight, Check, Copy, MapPin, Phone } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { personalInfo } from '@/data/personalInfo'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import { useParallax } from '@/hooks/useParallax'
import { useProfile } from '@/hooks/useProfile'
import { useSocialLinks } from '@/hooks/useSocialLinks'
import { useI18n } from '@/i18n/context'
import { cn } from '@/utils/cn'
import { sectionIndex } from '@/utils/content'
import { ExternalLink } from '../ui/ExternalLink'
import { PulseDot } from '../ui/PulseDot'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { ContactForm } from './ContactForm'

const rowClass = 'group flex min-w-0 flex-1 items-center gap-4 rounded-2xl border border-line bg-surface p-3 pr-4 transition-colors'

interface MethodRowProps {
  icon: ReactNode
  label: string
  value: string
  /** Language of `value` (handles and addresses are Latin) */
  valueLang?: string
  linked: boolean
}

function MethodRow({ icon, label, value, valueLang, linked }: MethodRowProps) {
  return (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-bg-sunken text-fg transition-colors group-hover:border-accent/40 group-hover:text-accent-fg dark:bg-white/[0.03]">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-fg-muted">{label}</span>
        <span lang={valueLang} className="block truncate text-[0.9375rem] font-medium text-fg">
          {value}
        </span>
      </span>
      {linked && (
        <ArrowUpRight
          aria-hidden
          className="size-4 text-fg-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
        />
      )}
    </>
  )
}

export function Contact() {
  const { t, l } = useI18n()
  const profile = useProfile()
  const socialLinks = useSocialLinks()
  const { copied, copy } = useCopyToClipboard()
  const glowRef = useRef<HTMLDivElement>(null)
  useParallax(glowRef, -0.12)
  const { email, phone, availability } = personalInfo

  // Email first — the most direct way to reach you — then LinkedIn and GitHub.
  const order = ['email', 'linkedin', 'github'] as const
  const links = order.flatMap((key) => socialLinks.filter((link) => link.key === key))

  return (
    <Section id="contact" className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div ref={glowRef} className="absolute inset-0">
          <div className="absolute -bottom-40 left-1/2 size-[44rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <SectionHeading
            id="contact"
            index={sectionIndex('contact')}
            eyebrow={t.contact.eyebrow}
            title={t.contact.title}
            subtitle={t.contact.description}
            flush
            className="mb-10"
          />

          <Reveal delay={0.05}>
            <ul className="space-y-3">
              {links.flatMap(({ key, icon: Icon, label, handle, href, external }) => {
                const row = <MethodRow icon={<Icon aria-hidden className="size-[1.125rem]" />} label={label} value={handle} valueLang="en" linked />
                // The phone number sits right after the email address.
                const phoneRow = key === 'email' && phone && (
                  <li key="phone" className="flex">
                    <a href={phone.href} className={cn(rowClass, 'hover:border-line-strong')}>
                      <MethodRow icon={<Phone aria-hidden className="size-[1.125rem]" />} label={t.contact.methods.phone} value={phone.display} valueLang="en" linked />
                    </a>
                  </li>
                )
                return [
                  <li key={key} className="flex items-stretch gap-2">
                    {external ? (
                      <ExternalLink href={href} className={cn(rowClass, 'hover:border-line-strong')}>
                        {row}
                      </ExternalLink>
                    ) : (
                      <a href={href} className={cn(rowClass, 'hover:border-line-strong')}>
                        {row}
                      </a>
                    )}
                    {key === 'email' && (
                      <button
                        type="button"
                        onClick={() => copy(email)}
                        aria-label={t.contact.copyEmail}
                        title={t.contact.copyEmail}
                        className="grid w-12 shrink-0 place-items-center rounded-2xl border border-line bg-surface text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
                      >
                        {copied ? <Check aria-hidden className="size-4 text-emerald-500" /> : <Copy aria-hidden className="size-4" />}
                      </button>
                    )}
                  </li>,
                  phoneRow,
                ]
              })}
              <li className="flex">
                <div className={rowClass}>
                  <MethodRow icon={<MapPin aria-hidden className="size-[1.125rem]" />} label={t.contact.methods.location} value={profile.location} linked={false} />
                </div>
              </li>
            </ul>
            {/* Announces the copy result to screen readers */}
            <p role="status" className="sr-only">
              {copied ? t.contact.copied : ''}
            </p>

            {availability.open && (
              <p className="mt-6 inline-flex items-center gap-2.5 text-sm text-fg-muted">
                <PulseDot />
                {l(availability.text)}
              </p>
            )}
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="border-gradient glass rounded-3xl border border-line p-6 shadow-lift sm:p-8">
            <div className="mb-7">
              <h3 className="text-xl font-semibold tracking-tight text-fg">{t.contact.formTitle}</h3>
              <p className="mt-1 text-sm text-fg-muted">{t.contact.formSubtitle}</p>
            </div>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
