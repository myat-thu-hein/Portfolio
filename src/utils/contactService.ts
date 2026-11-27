/**
 * Contact form delivery.
 *
 * Messages are sent with the first option that is configured:
 *  1. VITE_WEB3FORMS_ACCESS_KEY → https://web3forms.com (free; emails you each submission)
 *  2. VITE_CONTACT_ENDPOINT     → any endpoint that accepts a JSON POST and returns 2xx
 *                                 (e.g. https://formspree.io/f/<id>, Getform, or your own API)
 *  3. Default: FormSubmit       → https://formsubmit.co (free, no account or API key).
 *     Sends to VITE_FORMSUBMIT_ID if set (the private alias FormSubmit gives you after
 *     activation), otherwise to the email address in src/data/personalInfo.ts.
 *     ONE-TIME SETUP: the first message triggers an "Activate Form" email from FormSubmit to
 *     that inbox. Until the link in it is clicked, FormSubmit answers every message with
 *     {"success":"false","message":"This form needs Activation…"} and nothing is delivered;
 *     the form then shows an error (reason 'not-activated') with a pre-filled email fallback.
 *
 * A message is only reported as sent when the service explicitly confirms it
 * ({"success": true} / {"success": "true"}); anything else is treated as a failure.
 */
import { personalInfo } from '@/data/personalInfo'
import { siteConfig } from '@/data/site'
import type { ContactValues } from './validation'

const WEB3FORMS_URL = 'https://api.web3forms.com/submit'
const TIMEOUT_MS = 20000

const accessKey = siteConfig.contact.web3formsAccessKey?.trim()
const endpoint = siteConfig.contact.endpoint?.trim()
const formSubmitTarget = siteConfig.contact.formSubmitId?.trim() || personalInfo.email

export type ContactProvider = 'web3forms' | 'endpoint' | 'formsubmit'

export const contactProvider: ContactProvider = accessKey ? 'web3forms' : endpoint ? 'endpoint' : 'formsubmit'

/** Why a message was not delivered (drives the message shown to the visitor). */
export type DeliveryFailure = 'not-activated' | 'rejected' | 'server' | 'network' | 'timeout'

export class ContactDeliveryError extends Error {
  readonly reason: DeliveryFailure

  constructor(reason: DeliveryFailure, message: string) {
    super(message)
    this.name = 'ContactDeliveryError'
    this.reason = reason
  }
}

interface Request {
  url: string
  body: Record<string, string>
}

function buildRequest(values: ContactValues, honeypot: string): Request {
  const payload = {
    name: values.name.trim(),
    email: values.email.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
  }
  const subject = `[Portfolio] ${payload.subject}`

  switch (contactProvider) {
    case 'web3forms':
      return {
        url: WEB3FORMS_URL,
        body: { access_key: accessKey as string, ...payload, subject, from_name: 'Portfolio contact form', replyto: payload.email, botcheck: honeypot },
      }
    case 'endpoint':
      return { url: endpoint as string, body: { ...payload, _subject: subject, _replyto: payload.email, _gotcha: honeypot } }
    case 'formsubmit':
      return {
        // Same URL format as FormSubmit's documentation: the address (or alias) as-is in the path.
        url: `https://formsubmit.co/ajax/${formSubmitTarget}`,
        body: { ...payload, _subject: subject, _replyto: payload.email, _template: 'table', _captcha: 'false', _honey: honeypot },
      }
  }
}

const successFlag = (data: unknown) => (typeof data === 'object' && data !== null && 'success' in data ? data.success : undefined)
const serviceMessage = (data: unknown) => (typeof data === 'object' && data !== null && 'message' in data ? String(data.message) : '')

/**
 * Decides whether the service really accepted the message.
 * FormSubmit and Web3Forms must say so explicitly ({ success: true } or { success: "true" }):
 * an HTML page, an empty body or a captcha page with status 200 is NOT a success.
 * A custom endpoint only needs a 2xx status (unless it answers { success: false }).
 */
function isConfirmed(response: Response, data: unknown): boolean {
  if (!response.ok) return false
  const flag = successFlag(data)
  if (flag === false || flag === 'false') return false
  if (contactProvider === 'endpoint') return true
  return flag === true || flag === 'true'
}

export async function sendContactMessage(values: ContactValues, honeypot = ''): Promise<void> {
  const { url, body } = buildRequest(values, honeypot)
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS)

  let response: Response
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    })
  } catch (error) {
    const timedOut = controller.signal.aborted
    throw new ContactDeliveryError(timedOut ? 'timeout' : 'network', error instanceof Error ? error.message : 'Network error')
  } finally {
    window.clearTimeout(timer)
  }

  const data: unknown = await response.json().catch(() => null)
  if (isConfirmed(response, data)) return

  const message = serviceMessage(data)
  const reason: DeliveryFailure = /activat/i.test(message) ? 'not-activated' : response.ok ? 'rejected' : 'server'
  // Owner-facing diagnostic (visible in the browser console), e.g. FormSubmit's activation notice.
  console.warn(`[contact form] ${contactProvider} did not accept the message (HTTP ${response.status})${message ? `: ${message}` : ''}`)
  throw new ContactDeliveryError(reason, message || `HTTP ${response.status}`)
}

/** mailto: link with the visitor's message pre-filled (offered when sending fails). */
export function buildMailtoLink(to: string, values: ContactValues): string {
  const body = `${values.message.trim()}\n\n— ${values.name.trim()}${values.email.trim() ? ` <${values.email.trim()}>` : ''}`
  return `mailto:${to}?subject=${encodeURIComponent(values.subject.trim() || 'Internship opportunity')}&body=${encodeURIComponent(body)}`
}
