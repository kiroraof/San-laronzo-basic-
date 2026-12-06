import { useEffect, useMemo, useState } from 'react'
import { translations } from '../data/translations'
import { LanguageContext } from './useLanguage'

const STORAGE_KEY = 'san-lorenzo-lang'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved && translations[saved]) return saved
    } catch {
      // Ignore storage errors
    }
    return 'nl'
  })

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage errors
    }
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      setLang: (next) => {
        if (translations[next]) setLang(next)
      },
      t: translations[lang] || translations.nl,
    }),
    [lang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
