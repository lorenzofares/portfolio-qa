import { useLang } from '../../i18n/context'
import { useState } from 'react'

export default function ThemeToggle() {
  const { t } = useLang()
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'dark')

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch { /* sin almacenamiento */ }
    setTheme(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t(theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro')}
      className="grid size-11 cursor-pointer place-items-center rounded-full border border-linea bg-panel text-lg"
    >
      <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
    </button>
  )
}