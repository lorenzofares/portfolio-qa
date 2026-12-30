import CaseShell from './CaseShell'

export default function BugReportCard({ bug }) {
  return (
    <CaseShell {...bug} defaultOpen>
      <p><small className="block text-muted">Descripción</small>{bug.description}</p>

      <div>
        <small className="text-muted">Pasos para reproducir</small>
        <ol className="list-decimal pl-5">
          {bug.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <p className="rounded-btn bg-ok p-3">
          <small className="block text-muted">Resultado esperado</small>{bug.expected}
        </p>
        <p className="rounded-btn bg-error p-3">
          <small className="block text-muted">Resultado actual</small>{bug.actual}
        </p>
      </div>

      <small className="text-muted">Evidencia</small>
      <div className="grid gap-4 sm:grid-cols-2">
        {bug.evidence.map(({ src, caption }) => (
          <figure key={caption} className="max-w-[300px]">
            <img src={src} alt={caption} loading="lazy" className="w-full rounded-btn border border-borde" />
            <figcaption className="text-[13px]">{caption}</figcaption>
          </figure>
        ))}
      </div>
    </CaseShell>
  )
}