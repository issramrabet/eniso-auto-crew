import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { translations } from '../i18n/translations.js'

const STORAGE_KEY = 'lang'
const LangContext = createContext(null)

// First visit: use the browser language (English → EN, anything else → FR).
// After that, the visitor's choice is remembered.
function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'fr') return saved
  } catch {
    /* storage blocked — fall through */
  }
  const nav = typeof navigator !== 'undefined' ? navigator.language || '' : ''
  return nav.toLowerCase().startsWith('en') ? 'en' : 'fr'
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)

  const setLang = useCallback((next) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', translations[lang]['meta.description'])
  }, [lang])

  // t('key')            → UI string
  // t('key', { n: 3 })  → replaces {n}
  const t = useCallback(
    (key, vars) => {
      const str = translations[lang]?.[key] ?? translations.en[key]
      if (str === undefined) {
        if (import.meta.env.DEV) console.warn('Missing translation key:', key)
        return key
      }
      return vars ? str.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '') : str
    },
    [lang],
  )

  // tr({ en: '…', fr: '…' }) → picks the current language (falls back to English)
  const tr = useCallback((obj) => (obj ? obj[lang] ?? obj.en ?? '' : ''), [lang])

  const formatDate = useCallback(
    (iso, options = { day: 'numeric', month: 'long', year: 'numeric' }) =>
      new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { ...options, timeZone: 'UTC' }).format(new Date(iso)),
    [lang],
  )

  const value = useMemo(() => ({ lang, setLang, t, tr, formatDate }), [lang, setLang, t, tr, formatDate])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>')
  return ctx
}
