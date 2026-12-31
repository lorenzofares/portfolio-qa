import { useLang } from '../../i18n/context'
export default function Ticket({ project, children }) {
  const { t } = useLang()
  const { code, meta, focus } = project

  return (
    <article className="border-2 border-noche bg-white">
      <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 bg-noche px-4 py-2 font-mono text-xs text-white">
        <span>{code} · {t(meta)}</span>
        <span className="text-pass">{t(focus)}</span>
      </div>
      <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-2 lg:items-center">{children}</div>
    </article>
  )
}