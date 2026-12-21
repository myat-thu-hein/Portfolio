import { ArrowUpRight, Check, Copy, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { personalInfo } from '@/data/personalInfo'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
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

const rowClass =
  'group flex min-w-0 flex-1 items-center gap-3.5 rounded-2xl border border-line bg-bg-elevated/70 p-2.5 pr-4 transition-colors dark:bg-white/[0.025]'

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
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-fg ring-1 ring-accent/20 transition-colors group-hover:bg-accent/15">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-fg-muted">{label}</span>
        <span lang={valueLang} className="block text-[0.9375rem] font-medium text-fg [overflow-wrap:anywhere]">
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
  const { email, phone, availability } = personalInfo

  // Email first — the most direct way to reach you — then LinkedIn and GitHub.
  const order = ['email', 'linkedin', 'github'] as const
  const links = order.flatMap((key) => socialLinks.filter((link) => link.key === key))

  return (
    <Section id="contact" className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[40rem] bg-[radial-gradient(50%_60%_at_50%_100%,color-mix(in_oklab,var(--accent)_12%,transparent),transparent)]" />

      <SectionHeading
        id="contact"
        index={sectionIndex('contact')}
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        subtitle={t.contact.description}
      />

      <Reveal delay={0.05}>
        <div className="card rounded-[2rem] p-2 shadow-lift">
          <div className="grid grid-cols-1 gap-2 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            {/* Contact details */}
            <div className={cn('relative flex flex-col overflow-hidden rounded-[1.6rem] border border-line bg-bg-sunken/80 p-3 xs:p-4 sm:p-7 dark:bg-white/[0.02]', !availability.open && 'lg:justify-center')}>
              <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/15 blur-3xl" />
              <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,#000,transparent_60%)]" />

              <ul className={cn('relative space-y-2.5', availability.open && 'mb-6')}>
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
                          className="grid w-12 shrink-0 place-items-center rounded-2xl border border-line bg-bg-elevated/70 text-fg-muted transition-colors hover:border-line-strong hover:text-fg dark:bg-white/[0.025]"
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
                <p className="relative flex items-start gap-2.5 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-3.5 text-sm text-fg lg:mt-auto">
                  <PulseDot className="mt-1.5" />
                  {l(availability.text)}
                </p>
              )}
            </div>

            {/* Form */}
            <div className="p-4 sm:p-6 lg:p-8">
              <div className="mb-7">
                <h3 className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">{t.contact.formTitle}</h3>
                <p className="mt-1 text-sm text-fg-muted">{t.contact.formSubtitle}</p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
