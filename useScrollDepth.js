import { useEffect } from 'react'

export function useScrollDepth(mainRef) {
  useEffect(() => {
    const sections = Array.from(mainRef.current.children)
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    function paint() {
      frame = 0
      const height = window.innerHeight
      const remaining = document.documentElement.scrollHeight - window.scrollY - height
      const bounds = sections.map(section => section.getBoundingClientRect())
      bounds.forEach(({ top, bottom }, index) => {
        // Keep the central reading area still, including within tall sections.
        const entering = Math.max(0, (top - height * 0.44) / (height * 0.56))
        const leaving = Math.max(0, (height * 0.50 - bottom) / (height * 0.50))
        const arrival = index === sections.length - 1
          ? Math.min(entering, Math.max(0, remaining / (height * 0.4)))
          : entering
        const depth = Math.max(-1, Math.min(1, arrival - leaving))
        sections[index].style.setProperty('--depth', depth.toFixed(4))
        sections[index].style.setProperty('--distance', Math.abs(depth).toFixed(4))
      })
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    const observer = new ResizeObserver(schedule)
    function stop() {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      observer.disconnect()
      cancelAnimationFrame(frame)
      frame = 0
    }

    function sync() {
      stop()
      if (preference.matches) return
      sections.forEach(section => observer.observe(section))
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', schedule)
      paint()
    }

    sync()
    preference.addEventListener('change', sync)
    return () => {
      stop()
      preference.removeEventListener('change', sync)
    }
  }, [mainRef])
}
