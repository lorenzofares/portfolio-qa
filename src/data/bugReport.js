import datos from '../assets/evidence/bug-datos.png'
import resultado from '../assets/evidence/bug-resultado.png'

export const bugReport = {
  id: 'SP2-CP10',
  title: 'El registro no valida el campo Nombre',
  status: 'Closed',
  meta: [
    ['Estado', 'Closed'],
    ['Prioridad', 'Alta'],
    ['Severidad', 'Alta'],
    ['Fecha', '06/03/2025'],
    ['Reportado por', 'Lorenzo Fares'],
    ['Asignado a', 'Team Front'],
    ['Ambiente', 'QA'],
  ],
  description: 'Caso negativo con Selenium: creación de una cuenta de cliente en NomadNook ingresando datos inválidos.',
  steps: [
    'Ingresar a la sección “Crear Cuenta”',
    'Ingresar una única letra “F” en el campo nombre',
    'Completar los demás campos con datos inválidos (apellido con números, email sin @ y contraseña de menos de 8 caracteres) y apretar “Crear Cuenta”',
    'Observar la validación del campo nombre',
  ],
  expected: 'El sistema nos muestra una alerta indicando que el nombre tiene un formato incorrecto.',
  actual: 'Al ingresar solo la letra “F”, no nos muestra la alerta de validación en el nombre.',
  evidence: [
    { src: datos, caption: 'Datos ingresados' },
    { src: resultado, caption: 'Resultado al crear la cuenta' },
  ],
}