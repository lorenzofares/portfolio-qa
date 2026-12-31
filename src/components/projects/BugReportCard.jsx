import { useLang } from '../../i18n/context'
import CaseShell from './CaseShell'

export default function BugReportCard({ bug }) {
  const { t } = useLang()
  return (
    <CaseShell {...bug} defaultOpen>
      <p><small className="block text-muted">{t('Descripción')}</small>{t(bug.description)}</p>

      <div>
        <small className="text-muted">{t('Pasos para reproducir')}</small>
        <ol className="list-decimal pl-5">
          {bug.steps.map((step) => <li key={step}>{t(step)}</li>)}
        </ol>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <p className="rounded-btn bg-ok p-3">
          <small className="block text-muted">{t('Resultado esperado')}</small>{t(bug.expected)}
        </p>
        <p className="rounded-btn bg-error p-3">
          <small className="block text-muted">{t('Resultado actual')}</small>{t(bug.actual)}
        </p>
      </div>

      <small className="text-muted">{t('Evidencia')}</small>
      <div className="grid gap-4 sm:grid-cols-2">
        {bug.evidence.map(({ src, caption }) => (
          <figure key={caption} className="max-w-[300px]">
            <img src={src} alt={t(caption)} loading="lazy" className="w-full rounded-btn border border-borde" />
            <figcaption className="text-[13px]">{t(caption)}</figcaption>
          </figure>
        ))}
      </div>
    </CaseShell>
  )
}