import { useLang } from '../../i18n/context'
import { marqueeItems } from '../../data/marquee'

const half = [...marqueeItems, ...marqueeItems, ...marqueeItems]

export default function Marquee() {
  const { t } = useLang()

  return (
    <div className="on-dark flex border-y border-linea bg-panel font-mono text-sm text-crema">
      <span aria-hidden="true" className="shrink-0 border-r border-linea px-3 py-3 font-semibold text-pass sm:px-5">
        $ stack<span className="hidden sm:inline"> --list</span>
      </span>
      <p className="sr-only">{t('Herramientas y metodologías')}: {marqueeItems.join(', ')}</p>

      <div aria-hidden="true" className="min-w-0 flex-1 overflow-hidden py-3 whitespace-nowrap select-none">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] active:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-6 pr-6">
              {half.map((item, i) => (
                <span key={i}>
                  <span className="text-run">▸</span> {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}