import { useLang } from '../../i18n/context'
import { useState } from 'react'
import SuiteHeading from '../ui/SuiteHeading'
import Button from '../ui/Button'
import Ticket from '../projects/Ticket'
import Carousel from '../projects/Carousel'
import ProjectInfo from '../projects/ProjectInfo'
import CaseStudy from '../projects/CaseStudy'
import { nomadNook, hermanosJotaProject } from '../../data/projects'
import ApiTests from '../projects/ApiTests'

export default function Projects() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)

  return (
    <section id="proyectos" className="on-light bg-crema px-5 py-16 lg:py-24">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-8">
        <div>
          <SuiteHeading name={t('Proyectos')} className="text-salvia-oscura" />
          <h2 className="my-2 font-sans text-3xl sm:text-title">{t('Proyectos')}</h2>
          <p className="text-muted">
            {t('Dos casos: en uno mi foco fue probar; en el otro, gestionar y construir.')}
          </p>
        </div>

        <Ticket project={nomadNook}>
          <Carousel slides={nomadNook.slides} />
          <ProjectInfo project={nomadNook}>
            <Button
              as="button"
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="casos"
            >
              {t(open ? 'Ocultar evidencia ↑' : 'Ver casos y evidencia ↓')}
            </Button>
          </ProjectInfo>
        </Ticket>

        <div id="casos" hidden={!open}>
          <CaseStudy />
        </div>

        <Ticket project={hermanosJotaProject}>
          <ProjectInfo project={hermanosJotaProject}>
            <ApiTests />
          </ProjectInfo>

          <img
            src={hermanosJotaProject.image}
            alt={t('Página de inicio de Hermanos Jota')}
            className="aspect-16/10 w-full border-2 border-noche object-cover object-top"
          />
        </Ticket>
      </div>
    </section>
  )
}