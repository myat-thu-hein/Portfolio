import type { Lang } from '@/types'

export interface LanguageOption {
  code: Lang
  /** Name of the language in that language */
  nativeName: string
  /** Name in English (for screen readers / tooltips) */
  englishName: string
  short: string
  /** Open Graph locale */
  locale: string
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', short: 'EN', locale: 'en_US' },
  { code: 'my', nativeName: 'မြန်မာ', englishName: 'Burmese', short: 'MY', locale: 'my_MM' },
  { code: 'th', nativeName: 'ไทย', englishName: 'Thai', short: 'TH', locale: 'th_TH' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', short: 'JA', locale: 'ja_JP' },
]

export const DEFAULT_LANG: Lang = 'en'
export const LANG_STORAGE_KEY = 'mth-lang'

export function isLang(value: unknown): value is Lang {
  return value === 'en' || value === 'my' || value === 'th' || value === 'ja'
}
