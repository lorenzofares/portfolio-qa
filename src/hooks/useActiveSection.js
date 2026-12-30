import { useEffect, useState } from 'react'

export function useActiveSection(ids) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          setActive((current) => {
            if (isIntersecting) return target.id
            return current === target.id ? null : current
          })
        })
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )

    ids.forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [ids])

  return active
}