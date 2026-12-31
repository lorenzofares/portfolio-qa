import { useLang } from '../../i18n/context'
import { Fragment, useState } from 'react'
import { steps } from '../../data/process'

export default function Process() {
  const { t } = useLang()
  const [current, setCurrent] = useState(0)
  const { what, output, tools } = steps[current]

  return (
    <>
      <h3 className="mt-4 font-mono text-sm font-normal">{t('pipeline · mi proceso')}</h3>

      <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
        {steps.map(({ name }, i) => (
          <Fragment key={name}>
            {i > 0 && <span aria-hidden="true" className="hidden text-crema/50 lg:block">→</span>}
            <button
              type="button"
              aria-pressed={current === i}
              onClick={() => setCurrent(i)}
              className={`min-h-11 flex-1 cursor-pointer rounded-id border px-3 font-mono text-sm ${
                current === i ? 'border-pass bg-pass font-semibold text-noche' : 'border-linea hover:bg-panel'
              }`}
            >
              {i + 1}. {t(name)}
            </button>
          </Fragment>
        ))}
      </div>

      <div role="status" className="grid gap-5 border-l-4 border-pass bg-panel p-5 md:grid-cols-3">
        <p><small className="block font-mono text-pass">{t('qué hago')}</small>{t(what)}</p>
        <p><small className="block font-mono text-pass">{t('entregable')}</small><b>{t(output)}</b></p>
        <p><small className="block font-mono text-pass">{t('herramientas y técnicas')}</small>{t(tools)}</p>
      </div>
    </>
  )
}