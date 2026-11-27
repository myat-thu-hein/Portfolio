import { createContext, useContext } from 'react'
import type { Lang, LocalizedString } from '@/types'
import type { Dictionary } from './locales/en'

export interface I18nContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  /** UI dictionary for the active language */
  t: Dictionary
  /** Resolve a LocalizedString from src/data/* for the active language */
  l: (value: LocalizedString) => string
  /** Format a number for running text in the active language */
  n: (value: number) => string
}

export const I18nContext = createContext<I18nContextValue | null>(null)

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <LanguageProvider>')
  return ctx
}
