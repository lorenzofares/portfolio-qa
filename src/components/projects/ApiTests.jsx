const coverage = [
  ['Categorías', 'Listado y orden, alta, duplicado (409) y nombre faltante (400).'],
  ['Productos', 'Alta, consulta, filtro, edición y borrado.'],
  ['Casos negativos', 'Ids mal formados o inexistentes, datos faltantes y precio negativo (400 y 404).'],
]

export default function ApiTests() {
  return (
    <details>
      <summary className="min-h-11 cursor-pointer py-2 font-semibold">
        Pruebas de API con Postman
      </summary>

      <dl className="my-2">
        {coverage.map(([label, text]) => (
          <div key={label} className="border-t border-dashed border-noche/50 py-2">
            <dt className="font-mono text-xs font-semibold">{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>

      <a
        href="/assets/hermanos-jota-postman.json"
        download
        className="inline-flex min-h-11 items-center font-mono text-sm underline"
      >
        ↓ Descargar colección
      </a>
    </details>
  )
}