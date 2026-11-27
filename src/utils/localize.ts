import type { Lang, LocalizedString } from '@/types'

/** Returns the text for `lang`, falling back to English. */
export function resolveLocalized(value: LocalizedString, lang: Lang): string {
  if (typeof value === 'string') return value
  return value[lang] ?? value.en
}

/** Replaces {placeholders} in a translated string. */
export function format(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in vars ? String(vars[key]) : match))
}

const MYANMAR_DIGIT_ZERO = 0x1040 // ၀

/**
 * Formats a whole number for running text. Burmese uses Myanmar digits (၀–၉).
 * (Mapped directly: browsers' Intl data for Burmese digits is not consistently available.)
 */
export function formatNumber(value: number, lang: Lang): string {
  const digits = String(Math.trunc(value))
  if (lang !== 'my') return digits
  return digits.replace(/\d/g, (d) => String.fromCharCode(MYANMAR_DIGIT_ZERO + Number(d)))
}
