import { useLang } from '../../i18n/context'
import CaseShell from './CaseShell'

export default function TestCaseCard({ testCase, defaultOpen }) {
  const { t } = useLang()
  const { description, precondition, steps } = testCase

  return (
    <CaseShell {...testCase} defaultOpen={defaultOpen}>
      <p><small className="block text-muted">{t('Descripción')}</small>{t(description)}</p>
      <p><small className="block text-muted">{t('Precondición')}</small>{t(precondition)}</p>

      <ol className="text-sm">
        {steps.map(([action, expected], i) => (
          <li key={i} className="grid gap-1 border-t border-borde py-2 sm:grid-cols-[2rem_1fr_1fr] sm:gap-3">
            <b>{i + 1}</b>
            <span><small className="block text-muted">{t('Acción')}</small>{t(action)}</span>
            <span><small className="block text-muted">{t('Resultado esperado')}</small>{t(expected)}</span>
          </li>
        ))}
      </ol>
    </CaseShell>
  )
}