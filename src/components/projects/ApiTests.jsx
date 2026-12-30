const checks = [
  ['Crear dos veces la misma categoría', 'La rechaza (409)'],
  ['Crear un producto sin precio', 'Pide el precio (400)'],
  ['Poner un precio negativo', 'Lo rechaza (400)'],
  ['Buscar un producto que no existe', 'Avisa que no está (404)'],
  ['Crear un producto sin iniciar sesión', 'No lo permite (401)'],
  ['Crear un producto como cliente', 'No lo permite (403)'],
]

const cell = 'border border-[#ccc] px-2 py-1.5 text-left align-top'

export default function ApiTests() {
  return (
    <details>
      <summary className="min-h-11 cursor-pointer py-2 font-semibold">
        Qué probé en la API
      </summary>

      <div className="my-2 border border-[#ccc] bg-[#fff] font-mono text-xs text-[#17130f]">
        <p className="bg-[#1f6b45] px-3 py-2 font-semibold text-[#fff]">pruebas_api.xlsx</p>
        <table className="w-full border-collapse">
          <thead className="bg-[#e9e9e9]">
            <tr>
              <th scope="col" className={cell}>Situación</th>
              <th scope="col" className={cell}>Resultado esperado</th>
            </tr>
          </thead>
          <tbody>
            {checks.map(([situation, expected]) => (
              <tr key={situation}>
                <td className={cell}>{situation}</td>
                <td className={cell}>{expected}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <a
        href="/assets/hermanos-jota-postman.json"
        download
        className="inline-flex min-h-11 items-center font-mono text-sm underline"
      >
        ↓ Colección de Postman (para equipos técnicos)
      </a>
    </details>
  )
}