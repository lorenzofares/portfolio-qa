import { useLang } from './i18n/context'
import Navbar from './components/layout/Navbar'
import BackToTop from './components/layout/BackToTop'
import Hero from './components/sections/Hero'
import Marquee from './components/sections/Marquee'
import About from './components/sections/About'
import Projects from './components/sections/Projects'
import Stack from './components/sections/Stack'
import Timeline from './components/sections/Timeline'
import Contact from './components/sections/Contact'

export default function App() {
  const { t } = useLang()
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-30 focus:rounded-id focus:bg-pass focus:px-4 focus:py-3 focus:font-semibold focus:text-noche"
      >
        {t('Saltar al contenido')}
      </a>
      <span id="inicio" />
      <Navbar />
      <main id="contenido" tabIndex={-1} className="scroll-mt-[70px] outline-none">
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Stack />
        <Timeline />
      </main>
      <Contact />
      <BackToTop />
    </>
  )
}