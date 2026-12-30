const chip = 'border border-noche/30 px-2.5 py-1 font-mono text-xs'

function Chips({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => <li key={item} className={chip}>{item}</li>)}
    </ul>
  )
}

export default function ProjectInfo({ project, children }) {
  const { name, text, tags, stack, facts, links } = project

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <h3 className="font-sans text-2xl sm:text-project">{name}</h3>
      <p>{text}</p>

      {facts && (
        <dl className="border-y border-dashed border-noche/50 py-2 font-mono text-[13px]">
          {facts.map(([label, value]) => (
            <div key={label} className="flex flex-wrap justify-between gap-x-3 py-0.5">
              <dt>{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      <Chips items={tags} />

      {stack && (
        <div>
          <p className="mb-2 text-[13px] text-muted">Tecnologías del proyecto</p>
          <Chips items={stack} />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4">
        {links.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-mono text-sm underline"
          >
            {label} ↗
          </a>
        ))}
      </div>

      {children}
    </div>
  )
}