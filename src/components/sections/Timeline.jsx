import { useLang } from '../../i18n/context'
import SuiteHeading from '../ui/SuiteHeading'
import { timeline } from '../../data/timeline'

const commands = ['git log experiencia', 'git log formacion']

export default function Timeline() {
  const { t } = useLang()
  return (
    <section id="camino" className="on-light bg-crema px-5 py-16 lg:py-24">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-8">
        <div>
          <SuiteHeading name={t('Trayectoria')} className="text-salvia-oscura" />
          <h2 className="mt-2 font-sans text-3xl sm:text-title">{t('Trayectoria')}</h2>
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:gap-10">
          {timeline.map(({ title, items }, column) => (
            <div key={title} className="min-w-0">
              <h3 className="font-sans text-xl">{t(title)}</h3>
              <p aria-hidden="true" className="mt-1 mb-5 font-mono text-[13px] text-muted">
                $ {t(commands[column])}
              </p>

              <ol className="ml-1.5 border-l-2 border-noche">
                {items.map(({ date, role, detail }) => (
                  <li key={role} className="relative pb-7 pl-6 last:pb-0">
                    <span
                      aria-hidden="true"
                      className={`absolute top-1 -left-[7px] size-3 rounded-full border-2 border-noche ${
                        date === 'En curso' ? 'bg-run' : 'bg-white'
                      }`}
                    />
                    <span
                      className={`inline-block font-mono text-xs ${
                        date === 'En curso' ? 'rounded-id bg-run px-2 py-0.5 font-semibold' : 'text-muted'
                      }`}
                    >
                      {t(date)}
                    </span>
                    <b className="mt-1 block">{t(role)}</b>
                    <p>{t(detail)}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}