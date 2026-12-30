export const steps = [
  { name: 'Análisis', what: 'Reviso requerimientos e historias de usuario y detecto dudas antes de probar.', output: 'Criterios a validar y dudas resueltas', tools: 'Historias de usuario · Scrum' },
  { name: 'Planificación', what: 'Defino el alcance, las suites y la prioridad según el riesgo de cada flujo.', output: 'Alcance y suites por sprint', tools: 'Smoke · Regresión · Kanban' },
  { name: 'Diseño', what: 'Escribo casos positivos y negativos con precondiciones, pasos y resultado esperado.', output: 'Matriz de casos de prueba', tools: 'Google Sheets · Casos funcionales y de API' },
  { name: 'Ejecución', what: 'Ejecuto las pruebas funcionales, end-to-end y de API, y grabo flujos repetibles.', output: 'Resultados de cada ejecución', tools: 'Postman · Selenium IDE · MySQL' },
  { name: 'Reporte', what: 'Documento cada defecto con pasos para reproducirlo y evidencia, y lo sigo hasta el retest.', output: 'Reporte de defecto y seguimiento', tools: 'Jira · Capturas' },
]