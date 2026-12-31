import { useLang } from '../../i18n/context'
export default function CaseShell({ id, title, status, meta, defaultOpen, children }) {
  const { t } = useLang()
  return (
    <details open={defaultOpen} className="rounded-case bg-marfil text-cafe">
      <summary className="flex min-h-11 cursor-pointer flex-wrap items-center gap-3 px-4 py-3.5">
        <span className="rounded-id bg-etiqueta px-2 py-1 font-mono text-xs font-semibold">{id}</span>
        <b className="flex-1 basis-48">{t(title)}</b>
        <span className="rounded-pill bg-salvia-suave px-2.5 py-0.5 text-xs">{status}</span>
      </summary>

      <div className="flex flex-col gap-3 px-4 pb-4">
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {meta.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-muted">{t(label)}</dt>
              <dd className="font-semibold">{t(value)}</dd>
            </div>
          ))}
        </dl>
        {children}
      </div>
    </details>
  )
}