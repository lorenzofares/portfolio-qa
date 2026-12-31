import { useLang } from '../../i18n/context'
import { useState } from 'react'
import TestCaseCard from './TestCaseCard'
import BugReportCard from './BugReportCard'
import { testCases } from '../../data/testCases'
import { bugReport } from '../../data/bugReport'
import matriz from '../../assets/evidence/matriz.jpg'
import postman1 from '../../assets/evidence/postman-1.jpg'
import postman2 from '../../assets/evidence/postman-2.jpg'

const tabs = ['Casos destacados', 'Defecto reportado', 'Matriz', 'Postman']

const context = [
  ['Contexto', 'Sistema de reserva y alquiler de cabañas, proyecto integrador en equipo.'],
  ['Alcance de mis casos', 'Registro y sesión, búsqueda, favoritos, reservas, gestión de productos y endpoints.'],
  ['Enfoque', 'Casos funcionales y de API, con flujos grabados en Selenium IDE.'],
]

export default function CaseStudy() {
  const { t } = useLang()
  const [tab, setTab] = useState(0)

  return (
    <div className="on-dark flex flex-col gap-4 bg-noche px-4 py-6 text-crema sm:px-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {context.map(([label, text]) => (
          <p key={label}>
            <small className="block font-mono text-pass">{t(label)}</small>
            {t(text)}
          </p>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {tabs.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={tab === i}
            onClick={() => setTab(i)}
            className={`min-h-11 cursor-pointer rounded-id border border-linea px-3 py-2 font-mono text-sm font-semibold sm:px-5 ${
              tab === i ? 'bg-pass text-noche' : 'text-crema'
            }`}
          >
            {t(label)}
          </button>
        ))}
      </div>

      {tab === 0 && (
        <div className="on-light flex flex-col gap-2.5">
          {testCases.map((testCase, i) => (
            <TestCaseCard key={testCase.id} testCase={testCase} defaultOpen={i === 0} />
          ))}
        </div>
      )}

      {tab === 1 && (
        <div className="on-light">
          <BugReportCard bug={bugReport} />
        </div>
      )}

      {tab === 2 && (
        <a href={matriz} target="_blank" rel="noopener noreferrer" aria-label={t('Abrir la matriz en tamaño completo')}>
          <img src={matriz} alt={t('Casos diseñados en el sprint 3')} className="w-full rounded-id" />
        </a>
      )}

      {tab === 3 && (
        <div className="grid items-start justify-center gap-4 sm:grid-cols-[repeat(2,minmax(0,420px))]">
          <img src={postman1} alt={t('Colección Postman: usuario y reseña')} className="w-full rounded-id" />
          <img src={postman2} alt={t('Colección Postman: imagen, disponibilidad y categoría')} className="w-full rounded-id" />
        </div>
      )}
    </div>
  )
}