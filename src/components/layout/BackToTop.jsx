import { useLang } from '../../i18n/context'
import { useScrollProgress } from '../../hooks/useScrollProgress'

export default function BackToTop() {
  const { t } = useLang()
const { y } = useScrollProgress()

if (y < 200) return null

return (
    <a
    href="#inicio"
    aria-label={t('Volver arriba')}
    className="fixed right-5 bottom-5 z-10 grid size-12 place-items-center rounded-full bg-cafe text-xl text-white"
    >
    ↑
    </a>
)
}