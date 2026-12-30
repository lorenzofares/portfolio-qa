import inicio from '../assets/projects/nomadnook-inicio.jpg'
import busqueda from '../assets/projects/nomadnook-busqueda.jpg'
import detalle from '../assets/projects/nomadnook-detalle.jpg'
import reserva from '../assets/projects/nomadnook-reserva.jpg'
import favoritos from '../assets/projects/nomadnook-favoritos.jpg'
import hermanosJota from '../assets/projects/hermanos-jota.jpg'

export const nomadNook = {
  code: 'PRJ-01',
  meta: 'Proyecto integrador · Digital House · 2025',
  focus: 'Foco: testing',
  name: 'NomadNook',
  text: 'Reserva y alquiler de cabañas. Diseñé casos funcionales y de API, y automaticé flujos con Selenium IDE.',
  facts: [
    ['Casos', '24 diseñados'],
    ['Defecto destacado', 'SP2-CP10 · cerrado'],
  ],
  tags: ['Selenium IDE', 'Postman', 'Casos de prueba'],
  stack: ['JavaScript', 'React', 'Vite', 'Material UI', 'React Router', 'Axios', 'PostgreSQL'],
  links: [{ label: 'Código', href: 'https://github.com/lorenzofares/nomadnook' }],
  slides: [
    { src: inicio, caption: 'Inicio' },
    { src: busqueda, caption: 'Búsqueda con fechas' },
    { src: detalle, caption: 'Detalle y calendario' },
    { src: reserva, caption: 'Confirmación de reserva' },
    { src: favoritos, caption: 'Mis favoritos' },
  ],
}

export const hermanosJotaProject = {
  code: 'PRJ-02',
  meta: 'Proyecto final · ITBA · 2026',
  focus: 'Foco: gestión, desarrollo y API',
  name: 'Hermanos Jota',
  text: 'E-commerce MERN. Fui PM del equipo de 5, trabajé en front y back, y armé pruebas de API en Postman con apoyo de IA.',
  facts: [
    ['Requests de API', '25'],
    ['Pruebas automáticas', '55'],
  ],
  tags: ['React', 'Node.js', 'MongoDB', 'Trello', 'Postman'],
  links: [
    { label: 'Demo', href: 'https://hermanos-jota-ctrl-c.vercel.app' },
    { label: 'Código', href: 'https://github.com/JoaquinCofino/Hermanos-Jota-Ctrl-C' },
  ],
  image: hermanosJota,
  plan: [
    'Carrito: agregar, quitar, cantidades y totales.',
    'Contacto: campos vacíos, email inválido y envío correcto.',
    'Regresión sobre el catálogo después de cada cambio.',
  ],
}