import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { TRANSLATIONS, LOCALE_TAGS } from './translations'

const STORAGE_KEY = 'cles-agathe-lang'
const SUPPORTED_LANGS = ['fr', 'en', 'de']

const LanguageContext = createContext(null)

function detectInitialLang() {
  if (typeof window === 'undefined') return 'fr'

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored && SUPPORTED_LANGS.includes(stored)) return stored
  } catch {
    // localStorage unavailable, ignore
  }

  const browserLangs = window.navigator.languages || [window.navigator.language]
  for (const browserLang of browserLangs) {
    const short = (browserLang || '').slice(0, 2).toLowerCase()
    if (SUPPORTED_LANGS.includes(short)) return short
  }

  return 'fr'
}

function resolve(dictionary, path) {
  return path
    .split('.')
    .reduce((acc, key) => (acc && typeof acc === 'object' ? acc[key] : undefined), dictionary)
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectInitialLang)

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang
    }
  }, [lang])

  const setLang = (nextLang) => {
    if (!SUPPORTED_LANGS.includes(nextLang)) return
    setLangState(nextLang)
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang)
    } catch {
      // localStorage unavailable, ignore
    }
  }

  const t = useMemo(() => {
    return (path) => {
      const value = resolve(TRANSLATIONS[lang], path)
      if (value !== undefined) return value
      const fallback = resolve(TRANSLATIONS.fr, path)
      return fallback !== undefined ? fallback : path
    }
  }, [lang])

  const value = useMemo(
    () => ({ lang, setLang, t, localeTag: LOCALE_TAGS[lang] || 'fr-FR' }),
    [lang, t],
  )

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export const SUPPORTED_LANGUAGES = SUPPORTED_LANGS
