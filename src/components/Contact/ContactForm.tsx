import { CircleAlert, CircleCheck, LoaderCircle, Mail, Send } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { personalInfo } from '@/data/personalInfo'
import { useI18n } from '@/i18n/context'
import { cn } from '@/utils/cn'
import { buildMailtoLink, ContactDeliveryError, sendContactMessage, type DeliveryFailure } from '@/utils/contactService'
import { format } from '@/utils/localize'
import { CONTACT_LIMITS, validateContact, type ContactValues } from '@/utils/validation'
import { Button } from '../ui/Button'
import { buttonStyles } from '../ui/buttonStyles'

type Status = 'idle' | 'submitting' | 'success' | 'error'
type Field = keyof ContactValues
type FieldElement = HTMLInputElement | HTMLTextAreaElement

const FIELDS: Field[] = ['name', 'email', 'subject', 'message']
const EMPTY: ContactValues = { name: '', email: '', subject: '', message: '' }

const inputBase =
  'block w-full rounded-xl border bg-bg-elevated px-4 text-[0.9375rem] text-fg shadow-[inset_0_1px_2px_rgb(0_0_0/0.04)] placeholder:text-fg-subtle/80 transition-[border-color,box-shadow,background-color] read-only:opacity-70 focus:outline-none focus:ring-4 dark:bg-white/[0.03] dark:shadow-none dark:focus:bg-white/[0.05]'
const inputValid = 'border-line hover:border-line-strong focus:border-accent focus:ring-accent/15'
const inputInvalid = 'border-red-500/70 focus:border-red-500 focus:ring-red-500/15'

/* ----------------------------------------------------------------------------- */

interface FieldShellProps {
  id: string
  label: string
  error?: string
  hint?: ReactNode
  children: ReactNode
}

function FieldShell({ id, label, error, hint, children }: FieldShellProps) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-fg">
          {label}
          <span aria-hidden className="ml-0.5 text-accent-fg">
            *
          </span>
        </label>
        {hint}
      </div>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <m.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-start gap-1.5 overflow-hidden pt-2 text-sm text-red-600 dark:text-red-400"
          >
            <CircleAlert aria-hidden className="mt-0.5 size-3.5 shrink-0" />
            {error}
          </m.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const noticeTones = {
  error: {
    box: 'border-red-500/30 bg-red-500/[0.06]',
    title: 'text-red-700 dark:text-red-300',
    body: 'text-red-700/90 dark:text-red-200/90',
    icon: CircleAlert,
  },
}

/** Inline alert. `role="alert"` makes screen readers announce it as soon as it appears. */
function Notice({ tone, title, children }: { tone: keyof typeof noticeTones; title: string; children?: ReactNode }) {
  const styles = noticeTones[tone]
  const Icon = styles.icon
  return (
    <div role="alert" className={cn('rounded-xl border p-4 text-sm', styles.box)}>
      <p className={cn('flex items-center gap-2 font-semibold', styles.title)}>
        <Icon aria-hidden className="size-4 shrink-0" />
        {title}
      </p>
      {children && <div className={cn('mt-1', styles.body)}>{children}</div>}
    </div>
  )
}

function SuccessMessage({ onReset }: { onReset: () => void }) {
  const { t } = useI18n()
  const headingRef = useRef<HTMLHeadingElement>(null)

  // The form (and its focused submit button) just unmounted — keep keyboard focus in place.
  useEffect(() => headingRef.current?.focus(), [])

  return (
    <m.div
      role="status"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-[28rem] flex-col items-center justify-center text-center"
    >
      <span className="mb-5 grid size-16 place-items-center rounded-2xl bg-emerald-500/12 text-emerald-600 ring-1 ring-emerald-500/30 dark:text-emerald-400">
        <CircleCheck aria-hidden className="size-8" />
      </span>
      <h3 ref={headingRef} tabIndex={-1} className="text-xl font-semibold text-fg outline-none">
        {t.contact.successTitle}
      </h3>
      <p className="mt-2 max-w-sm text-fg-muted">{t.contact.success}</p>
      <Button variant="secondary" className="mt-7" onClick={onReset}>
        {t.contact.sendAnother}
      </Button>
    </m.div>
  )
}

/* ----------------------------------------------------------------------------- */

export function ContactForm() {
  const { t } = useI18n()
  const c = t.contact
  const uid = useId()
  const [values, setValues] = useState<ContactValues>(EMPTY)
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [attempted, setAttempted] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [failure, setFailure] = useState<DeliveryFailure | null>(null)
  const [honeypot, setHoneypot] = useState('')
  const fieldRefs = useRef<Partial<Record<Field, FieldElement | null>>>({})
  const focusFirstFieldOnReset = useRef(false)

  // Recomputed on every render so messages follow the active language.
  const errors = validateContact(values, c.errors)
  const errorFor = (field: Field) => (touched[field] || attempted ? errors[field] : undefined)
  const hasVisibleErrors = attempted && FIELDS.some((f) => errors[f])
  const submitting = status === 'submitting'
  const fieldId = (field: Field) => `${uid}-${field}`

  useEffect(() => {
    if (status === 'idle' && focusFirstFieldOnReset.current) {
      focusFirstFieldOnReset.current = false
      fieldRefs.current.name?.focus()
    }
  }, [status])

  /** Shared props for every input/textarea. */
  const register = (field: Field, className?: string) => {
    const error = errorFor(field)
    return {
      ref: (el: FieldElement | null) => {
        fieldRefs.current[field] = el
      },
      id: fieldId(field),
      name: field,
      value: values[field],
      required: true,
      // read-only rather than disabled, so focus is not lost while sending
      readOnly: submitting,
      onChange: (e: ChangeEvent<FieldElement>) => {
        setValues((v) => ({ ...v, [field]: e.target.value }))
        if (status === 'error') setStatus('idle')
      },
      onBlur: () => setTouched((prev) => ({ ...prev, [field]: true })),
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `${fieldId(field)}-error` : undefined,
      className: cn(inputBase, error ? inputInvalid : inputValid, className),
    }
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return
    setAttempted(true)

    const firstInvalid = FIELDS.find((f) => errors[f])
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus()
      return
    }

    setStatus('submitting')
    try {
      await sendContactMessage(values, honeypot)
      setValues(EMPTY)
      setTouched({})
      setAttempted(false)
      setStatus('success')
    } catch (error) {
      setFailure(error instanceof ContactDeliveryError ? error.reason : 'network')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <SuccessMessage
        onReset={() => {
          focusFirstFieldOnReset.current = true
          setStatus('idle')
        }}
      />
    )
  }

  const messageLength = values.message.trim().length

  return (
    <form noValidate onSubmit={onSubmit} aria-busy={submitting} className="relative space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FieldShell id={fieldId('name')} label={c.fields.name} error={errorFor('name')}>
          <input type="text" autoComplete="name" maxLength={CONTACT_LIMITS.name.max} placeholder={c.placeholders.name} {...register('name', 'h-12')} />
        </FieldShell>
        <FieldShell id={fieldId('email')} label={c.fields.email} error={errorFor('email')}>
          <input
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            maxLength={CONTACT_LIMITS.email.max}
            placeholder={c.placeholders.email}
            {...register('email', 'h-12')}
          />
        </FieldShell>
      </div>

      <FieldShell id={fieldId('subject')} label={c.fields.subject} error={errorFor('subject')}>
        <input type="text" maxLength={CONTACT_LIMITS.subject.max} placeholder={c.placeholders.subject} {...register('subject', 'h-12')} />
      </FieldShell>

      <FieldShell
        id={fieldId('message')}
        label={c.fields.message}
        error={errorFor('message')}
        hint={
          <span
            aria-hidden
            className={cn(
              'font-mono text-xs tabular-nums',
              messageLength > CONTACT_LIMITS.message.max ? 'text-red-600 dark:text-red-400' : 'text-fg-subtle',
            )}
          >
            {format(c.characters, { count: messageLength, max: CONTACT_LIMITS.message.max })}
          </span>
        }
      >
        <textarea rows={6} placeholder={c.placeholders.message} {...register('message', 'min-h-40 resize-y py-3 leading-relaxed')} />
      </FieldShell>

      {/* Spam trap — hidden from people and assistive technology; bots tend to fill it. */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>

      {hasVisibleErrors && <Notice tone="error" title={c.errors.summary} />}

      {/* Sending failed: say so plainly and offer the same message through the visitor's email app. */}
      {status === 'error' && (
        <Notice tone="error" title={c.errorTitle}>
          {failure === 'not-activated' && <p className="mb-1 font-medium">{c.errorReasons.notActivated}</p>}
          {(failure === 'network' || failure === 'timeout') && <p className="mb-1 font-medium">{c.errorReasons.network}</p>}
          <p>{format(c.error, { email: personalInfo.email })}</p>
          <a href={buildMailtoLink(personalInfo.email, values)} className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-3' })}>
            <Mail aria-hidden className="size-4" />
            {c.openEmailApp}
          </a>
        </Notice>
      )}

      <Button type="submit" size="lg" className="w-full sm:w-auto" aria-disabled={submitting || undefined}>
        {submitting ? (
          <>
            <LoaderCircle aria-hidden className="size-4 animate-spin" />
            {c.sending}
          </>
        ) : (
          <>
            <Send aria-hidden className="size-4" />
            {c.submit}
          </>
        )}
      </Button>
    </form>
  )
}
