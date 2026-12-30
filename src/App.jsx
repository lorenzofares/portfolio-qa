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
  return (
    <>
      <span id="inicio" />
      <Navbar />
      <Hero />
      <Marquee />
      <main>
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