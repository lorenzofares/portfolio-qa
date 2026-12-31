import { useLang } from '../../i18n/context'
import { useEffect, useState } from 'react'
import { profile, attributes, steps } from '../../data/profile'

const passed = steps.filter((step) => step.status === 'PASS').length
const button = 'inline-flex min-h-11 items-center justify-center rounded-id px-5 font-mono text-sm font-semibold'
const boxed = 'outline-2 outline-offset-2 outline-fail outline-dashed'
const struck = 'line-through decoration-fail decoration-3'
const cell = 'border border-[#ccc] px-2 py-1.5 text-left align-top sm:px-3'

export default function Hero() {
  const { t } = useLang()
  const { lang } = useLang()
  const [done, setDone] = useState(0)

  useEffect(() => {
    if (done >= steps.length) return
    const timer = setTimeout(() => setDone((n) => n + 1), 500)
    return () => clearTimeout(timer)
  }, [done])

  const finished = done >= steps.length

  return (
    <header className="on-dark bg-noche px-5 py-14 text-crema lg:py-24">
      <div className="mx-auto grid max-w-[1080px] gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div className="min-w-0">
          <p className="font-mono text-sm text-pass">describe('{profile.role}')</p>
          <h1 className="my-4 font-name text-name leading-[1.15] font-bold whitespace-nowrap">
            <span className="sr-only">Lorenzo Fares</span>
            <span aria-hidden="true">
              lorenzo<span className="text-pass">.</span>fares
              <span className="ml-1 inline-block h-[0.85em] w-[0.45em] bg-pass align-[-0.08em]" />
            </span>
          </h1>
          <p className="mb-4 text-2xl leading-[1.6] font-semibold sm:text-3xl">
            {lang === 'en' ? (
              <>
                Quality is <span className={boxed}>tested</span>, not{' '}
                <span className={struck}>assumed</span>.
              </>
            ) : (
              <>
                Calidad que se <span className={boxed}>prueba</span>, no se{' '}
                <span className={struck}>supone</span>.
              </>
            )}
          </p>
          <p className="mb-6 text-lg">{t(profile.intro)}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#proyectos" className={`${button} bg-pass text-noche`}>{t('▶ Ver proyectos')}</a>
            <a href={profile.cv} download="Lorenzo_Fares_CV.pdf" className={`${button} border border-crema/40`}>
              {t('↓ Descargar CV')}
            </a>
          </div>
        </div>

        <div className="on-light min-w-0 border border-[#ccc] bg-white font-mono text-xs text-noche">
          <p className="bg-[#1f6b45] px-3 py-2 font-semibold text-white">{t('caso_de_prueba.xlsx')}</p>

          <table className="w-full border-collapse">
            <tbody>
              {attributes.map(([label, value]) => (
                <tr key={label}>
                  <th scope="row" className={`${cell} w-[34%] bg-[#e9e9e9] font-semibold`}>{t(label)}</th>
                  <td className={cell}>{t(value)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <table className="w-full border-collapse">
            <thead className="bg-[#e9e9e9]">
              <tr>
                <th scope="col" className={cell}>{t('Paso')}</th>
                <th scope="col" className={`${cell} hidden sm:table-cell`}>{t('Resultado obtenido')}</th>
                <th scope="col" className={`${cell} w-16`}>{t('Estado')}</th>
              </tr>
            </thead>
            <tbody>
              {steps.map(({ action, result, status }, i) => {
                const shown = i < done
                return (
                  <tr key={action}>
                    <td className={cell}>
                      {t(action)}
                      <span className="block text-[11px] opacity-70 sm:hidden">{t(result)}</span>
                    </td>
                    <td className={`${cell} hidden sm:table-cell`}>{shown ? t(result) : ''}</td>
                    <td
                      className={`${cell} font-semibold ${
                        !shown ? '' : status === 'PASS' ? 'bg-pass' : 'bg-run'
                      }`}
                    >
                      {shown ? status : '···'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1">
            <span>
              {finished ? `${passed} Passed · ${steps.length - passed} Pending` : t('Ejecutando…')}
            </span>
            <button type="button" onClick={() => setDone(0)} className="min-h-11 cursor-pointer font-semibold underline">
              {t('↻ Volver a ejecutar')}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}