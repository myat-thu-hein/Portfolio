import type { Dictionary } from '@/i18n/locales/en'
import { format } from './localize'

export interface ContactValues {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>

export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  subject: { min: 3, max: 150 },
  message: { min: 10, max: 2000 },
} as const

// Pragmatic email check: something@something.tld, no spaces.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContact(values: ContactValues, t: Dictionary['contact']['errors']): ContactErrors {
  const errors: ContactErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (!name) errors.name = t.nameRequired
  else if (name.length < CONTACT_LIMITS.name.min) errors.name = t.nameShort
  else if (name.length > CONTACT_LIMITS.name.max) errors.name = format(t.tooLong, { max: CONTACT_LIMITS.name.max })

  if (!email) errors.email = t.emailRequired
  else if (email.length > CONTACT_LIMITS.email.max) errors.email = format(t.tooLong, { max: CONTACT_LIMITS.email.max })
  else if (!EMAIL_PATTERN.test(email)) errors.email = t.emailInvalid

  if (!subject) errors.subject = t.subjectRequired
  else if (subject.length < CONTACT_LIMITS.subject.min) errors.subject = t.subjectShort
  else if (subject.length > CONTACT_LIMITS.subject.max) errors.subject = format(t.tooLong, { max: CONTACT_LIMITS.subject.max })

  if (!message) errors.message = t.messageRequired
  else if (message.length < CONTACT_LIMITS.message.min) errors.message = t.messageShort
  else if (message.length > CONTACT_LIMITS.message.max) errors.message = format(t.tooLong, { max: CONTACT_LIMITS.message.max })

  return errors
}
