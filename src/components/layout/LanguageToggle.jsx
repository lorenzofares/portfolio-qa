import { useLang } from '../../i18n/context'

export default function LanguageToggle() {
  const { lang, setLang } = useLang()
  const next = lang === 'es' ? 'en' : 'es'

  return (
    <button
      type="button"
      lang={next}
      onClick={() => setLang(next)}
      aria-label={next === 'en' ? 'EN: switch to English' : 'ES: cambiar a español'}
      className="size-11 shrink-0 cursor-pointer rounded-full border border-linea bg-panel font-mono text-sm font-semibold"
    >
      {next.toUpperCase()}
    </button>
  )
}