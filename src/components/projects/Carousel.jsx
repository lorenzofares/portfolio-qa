import { useLang } from '../../i18n/context'
import { useState } from 'react'

const buttonClass =
  'size-11 shrink-0 cursor-pointer border-2 border-noche bg-white text-lg'

export default function Carousel({ slides }) {
  const { t } = useLang()
  const [index, setIndex] = useState(0)
  const move = (step) => setIndex((i) => (i + step + slides.length) % slides.length)

  return (
    <div className="min-w-0">
      <div className="overflow-hidden border-2 border-noche">
        <div
          className="flex transition-transform duration-600"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map(({ src, caption }, i) => (
            <img
              key={caption}
              src={src}
              alt={t(caption)}
              aria-hidden={i !== index}
              className="aspect-16/10 w-full shrink-0 bg-lino object-contain"
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 pt-2.5 text-center font-mono text-sm">
        <button type="button" onClick={() => move(-1)} aria-label={t('Captura anterior')} className={buttonClass}>
          ←
        </button>
        <span aria-live="polite">
          {t(slides[index].caption)} · {index + 1}/{slides.length}
        </span>
        <button type="button" onClick={() => move(1)} aria-label={t('Captura siguiente')} className={buttonClass}>
          →
        </button>
      </div>
    </div>
  )
}