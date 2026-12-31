import { useLang } from '../../i18n/context'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle'
import LanguageToggle from './LanguageToggle'
import { navLinks, sectionIds } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrollProgress } from '../../hooks/useScrollProgress'

export default function Navbar() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const section = useActiveSection(sectionIds)
  const { progress } = useScrollProgress()
  const active = progress > 0.99 ? 'contacto' : section

  return (
    <nav
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
      className="on-dark sticky top-0 z-20 flex items-center gap-2 border-b border-linea bg-noche px-4 py-3 text-crema sm:px-8"
    >
      <a href="#inicio" aria-label={t('Lorenzo Fares, volver al inicio')} onClick={() => setOpen(false)} className="mr-auto">
        <img src="/assets/logo-lf.svg" alt="" className="h-10 w-12 rounded-id bg-[#f6f0e7] p-1" />
      </a>

      <div
        id="menu"
        className={`absolute inset-x-0 top-full flex-col gap-1 border-b border-linea bg-noche p-3 sm:static sm:flex sm:flex-row sm:rounded-pill sm:border-0 sm:bg-panel sm:p-1 ${
          open ? 'flex' : 'hidden'
        }`}
      >
        {navLinks.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => setOpen(false)}
            aria-current={active === id ? 'location' : undefined}
            className={`flex min-h-11 items-center rounded-pill px-4 ${
              active === id ? 'bg-pass text-noche' : 'hover:bg-linea'
            }`}
          >
            {t(label)}
          </a>
        ))}
      </div>

      <LanguageToggle />
      <ThemeToggle />

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="menu"
        className="min-h-11 cursor-pointer rounded-pill bg-panel px-4 text-sm font-semibold sm:hidden"
      >
        {open ? t('Cerrar ✕') : t('Menú ☰')}
      </button>

      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-1 w-full origin-left bg-pass"
        style={{ transform: `scaleX(${progress})` }}
      />
    </nav>
  )
}