import React, { createContext, useContext, useState } from 'react'
import { de } from '../i18n/de'
import { en } from '../i18n/en'

const translations = { de, en }
const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('de')
  const tr = translations[lang]
  const t = (key) => key.split('.').reduce((obj, k) => obj?.[k], tr) ?? key
  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tr }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
