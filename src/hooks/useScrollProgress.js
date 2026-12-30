import { useEffect, useState } from 'react'

export function useScrollProgress() {
    const [scroll, setScroll] = useState({ y: 0, progress: 0 })

    useEffect(() => {
        const update = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const y = window.scrollY
        setScroll({ y, progress: max > 0 ? Math.min(y / max, 1) : 0 })
    }

    const frame = requestAnimationFrame(update)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
        cancelAnimationFrame(frame)
        window.removeEventListener('scroll', update)
        window.removeEventListener('resize', update)
    }
    }, [])

return scroll
}