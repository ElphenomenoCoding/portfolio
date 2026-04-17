import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import en from './en.json'
import fr from './fr.json'

const dictionaries = { en, fr }

const I18nContext = createContext({
  locale: 'en',
  setLocale: () => {},
  t: (key) => key,
})

function resolve(dict, path) {
  const parts = path.split('.')
  let cur = dict
  for (const p of parts) {
    if (cur == null) return undefined
    cur = cur[p]
  }
  return cur
}

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    return localStorage.getItem('locale') || 'en'
  })

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale
    }
  }, [locale])

  const setLocale = (next) => {
    setLocaleState(next)
    try { localStorage.setItem('locale', next) } catch {}
  }

  const value = useMemo(() => {
    const dict = dictionaries[locale] || dictionaries.en
    const t = (key, fallback) => {
      const v = resolve(dict, key)
      if (v !== undefined) return v
      const fb = resolve(dictionaries.en, key)
      return fb !== undefined ? fb : (fallback ?? key)
    }
    return { locale, setLocale, t }
  }, [locale])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useT() {
  return useContext(I18nContext)
}
