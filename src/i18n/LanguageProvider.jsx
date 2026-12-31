import { useEffect, useState } from 'react'
import { LanguageContext } from './context'
import { en } from './en'

const saved = () => {
  try { return localStorage.getItem('lang') === 'en' ? 'en' : 'es' } catch { return 'es' }
}

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(saved)

  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch { /* sin almacenamiento */ }
  }, [lang])

  // El texto en español es la clave; si falta la traducción, se muestra en español
  const t = (text) => (lang === 'en' ? (en[text] ?? text) : text)

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>
}