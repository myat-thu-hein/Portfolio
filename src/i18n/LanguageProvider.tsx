import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Lang, LocalizedString } from '@/types'
import { formatNumber, resolveLocalized } from '@/utils/localize'
import { I18nContext, type I18nContextValue } from './context'
import { DEFAULT_LANG, isLang, LANG_STORAGE_KEY } from './languages'
import en, { type Dictionary } from './locales/en'
import ja from './locales/ja'
import my from './locales/my'
import th from './locales/th'

const dictionaries: Record<Lang, Dictionary> = { en, my, th, ja }

/**
 * The Japanese font stylesheet is large, so it is loaded only when Japanese is chosen.
 * (Burmese and Thai faces are declared in main.tsx; their files load lazily via unicode-range.)
 */
const fontLoaders: Partial<Record<Lang, () => Promise<unknown>>> = {
  ja: () => import('@fontsource-variable/noto-sans-jp'),
}

function readInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch {
    /* storage unavailable (private mode) */
  }
  return DEFAULT_LANG
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    fontLoaders[lang]?.().catch(() => {
      /* fall back to system fonts */
    })
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang,
      t: dictionaries[lang],
      l: (v: LocalizedString) => resolveLocalized(v, lang),
      n: (v: number) => formatNumber(v, lang),
    }),
    [lang, setLang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
