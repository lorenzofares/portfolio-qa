import { useLang } from '../../i18n/context'
import SuiteHeading from '../ui/SuiteHeading'
import { contacts } from '../../data/contact'

export default function Contact() {
  const { t } = useLang()
  return (
    <footer id="contacto" className="on-dark bg-noche px-5 py-16 text-crema lg:py-24">
      <div className="mx-auto flex max-w-[760px] flex-col gap-4">
        <SuiteHeading name={t('Contacto')} />

        <div className="on-light border-2 border-crema bg-white text-noche">
          <div className="flex justify-between gap-3 bg-linea px-4 py-2 font-mono text-xs text-white">
            <span>TICKET · LF-CONTACTO</span>
            <span className="font-semibold text-run">OPEN</span>
          </div>

          <div className="p-4 sm:p-8">
            <h2 className="font-sans text-contact">{t('Hablemos.')}</h2>
            <p className="mt-3 mb-6">
              {t('Si querés contarme sobre un puesto o un proyecto, contactame por cualquiera de estos medios.')}
            </p>

            <ul className="font-mono text-sm">
              {contacts.map(({ action, value, href, external }) => (
                <li key={action} className="border-t border-dashed border-noche/50">
                  <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="group flex flex-col items-start gap-2 py-3 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <span className="inline-flex min-h-11 shrink-0 items-center rounded-id bg-pass px-4 font-semibold transition-transform group-hover:translate-x-1 sm:w-44">
                      <span aria-hidden="true" className="mr-2">▶</span>
                      {action}
                    </span>
                    <span className="min-w-0 wrap-anywhere group-hover:underline">{value}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}