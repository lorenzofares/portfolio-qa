import CaseShell from './CaseShell'

export default function TestCaseCard({ testCase, defaultOpen }) {
  const { description, precondition, steps } = testCase

  return (
    <CaseShell {...testCase} defaultOpen={defaultOpen}>
      <p><small className="block text-muted">Descripción</small>{description}</p>
      <p><small className="block text-muted">Precondición</small>{precondition}</p>

      <ol className="text-sm">
        {steps.map(([action, expected], i) => (
          <li key={i} className="grid gap-1 border-t border-borde py-2 sm:grid-cols-[2rem_1fr_1fr] sm:gap-3">
            <b>{i + 1}</b>
            <span><small className="block text-muted">Acción</small>{action}</span>
            <span><small className="block text-muted">Resultado esperado</small>{expected}</span>
          </li>
        ))}
      </ol>
    </CaseShell>
  )
}