import { useLang } from '../../i18n/context'
import SuiteHeading from '../ui/SuiteHeading'
import { indexCards } from '../../data/about'

export default function About() {
  const { lang, t } = useLang()
  return (
    <section id="sobre" className="on-dark bg-noche px-5 py-16 text-crema lg:py-24">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-6">
        <div>
          <SuiteHeading name={t('Sobre mí')} />
          <h2 className="mt-3 font-sans text-3xl leading-[1.4] sm:text-title">
            {lang === 'en' ? 'I test software and I know' : 'Pruebo software que sé'}{' '}
            <span className="outline-2 outline-offset-4 outline-fail outline-dashed">
              {lang === 'en' ? 'how it is built' : 'cómo se construye'}
            </span>
          </h2>
        </div>

        <ul className="divide-y divide-linea overflow-hidden rounded-chip border border-linea bg-panel font-mono text-sm">
          {indexCards.map(({ id, title, test }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="group flex min-h-14 flex-col justify-center gap-1 px-4 py-3 -outline-offset-4 hover:bg-linea sm:flex-row sm:items-center sm:justify-between"
              >
                <span>
                  <span aria-hidden="true" className="mr-2 inline-block transition-transform group-hover:translate-x-1">▸</span>
                  it('{t(test)}')
                </span>
                <span className="pl-5 text-pass sm:pl-0">{t(title)} →</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}