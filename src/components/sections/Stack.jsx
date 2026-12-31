import { useLang } from '../../i18n/context'
import { useState } from 'react'
import SuiteHeading from '../ui/SuiteHeading'
import Process from './Process'
import { categories } from '../../data/stack'

const files = ['testing.json', 'herramientas.json', 'desarrollo.json']

export default function Stack() {
  const { t } = useLang()
  const [tab, setTab] = useState(0)

  return (
    <section id="stack" className="on-dark bg-noche px-5 py-16 text-crema lg:py-24">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-6">
        <div>
          <SuiteHeading name={t('Stack y forma de trabajo')} />
          <h2 className="mt-2 font-sans text-3xl sm:text-title">{t('Stack y forma de trabajo')}</h2>
        </div>

        <div>
          <div className="flex flex-wrap font-mono text-sm">
            {files.map((file, i) => (
              <button
                key={file}
                type="button"
                aria-pressed={tab === i}
                onClick={() => setTab(i)}
                className={`min-h-11 cursor-pointer border-t-2 px-3 sm:px-5 ${
                  tab === i ? 'border-pass bg-panel' : 'border-transparent hover:bg-linea'
                }`}
              >
                {t(file)}
              </button>
            ))}
          </div>

          <div className="bg-panel p-3 sm:p-5">
            <p className="mb-3 font-mono text-xs text-pass">// {t(categories[tab].label)}</p>
            <ul className="grid grid-cols-3 gap-2 sm:grid-cols-[repeat(auto-fill,minmax(110px,1fr))] sm:gap-3">
              {categories[tab].items.map(({ name, icon, color, path }, i) => (
                <li
                  key={name}
                  style={{ animationDelay: `${i * 0.05}s` }}
                  className="flex animate-pop flex-col items-center gap-2.5 border border-linea px-1 py-4 text-center font-mono text-xs transition-transform hover:-translate-y-1.5 hover:border-pass"
                >
                  <span className={`grid size-12 place-items-center rounded-chip ${color ?? 'bg-white'}`}>
                    {icon ? (
                      <img src={icon} alt="" className="size-9 object-contain" />
                    ) : (
                      <svg viewBox="0 0 24 24" className="size-6.5" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={path} />
                      </svg>
                    )}
                  </span>
                  {t(name)}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Process />
      </div>
    </section>
  )
}