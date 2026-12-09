import { useEffect, useRef } from 'react'

const symbols = '01<>/{}[]:=+*'
const clamp = (value: number) => Math.min(1, Math.max(0, value))

export function SectionTitle({children: title}: {children: string}) {
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const el = heading.current
    if (!el) return
    const letters = Array.from(el.querySelectorAll<HTMLElement>('.title-letter'))
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let hoveredAt = -Infinity

    function paint(time: number) {
      frame = 0
      if (!el) return
      const height = window.innerHeight
      const {top, bottom} = el.getBoundingClientRect()
      const remaining = document.documentElement.scrollHeight - height - window.scrollY
      const entering = clamp(Math.min((top / height - .64) / .36, remaining / (height * .28)))
      const leaving = clamp((.08 - bottom / height) / .13)
      const elapsed = time - hoveredAt
      letters.forEach((letter, i) => {
        const phase = elapsed / 520 - i * .045
        const ripple = phase > 0 && phase < 1 ? Math.sin(phase * Math.PI) * .30 : 0
        const progress = clamp((entering + leaving) * 1.35 - (i % 4) * .07 + ripple)
        const sign = i % 2 === 0 ? 1 : -1
        const face = letter.firstElementChild as HTMLElement
        const code = letter.lastElementChild as HTMLElement
        const mix = clamp((progress - .09) * 4)
        letter.style.transform = progress ? `translate3d(${(i-(letters.length-1)/2)*8*progress}px,${sign*progress*36}px,${-progress*66}px) rotateY(${sign*progress*135}deg) rotateX(${progress*38}deg)` : ''
        face.style.opacity = String(1 - mix)
        code.style.opacity = String(mix)
        if (mix) code.textContent = symbols[(i * 7 + Math.floor(progress * 14)) % symbols.length]
      })
      if (elapsed < 520 * (1 + letters.length * .045)) schedule()
    }
    function schedule() {
      if (!frame && !preference.matches) frame = requestAnimationFrame(paint)
    }
    function replay() { hoveredAt = performance.now(); schedule() }
    function reset() {
      cancelAnimationFrame(frame)
      frame = 0
      for (const letter of letters) {
        letter.removeAttribute('style')
        for (const layer of letter.children) layer.removeAttribute('style')
      }
      schedule()
    }
    const resize = new ResizeObserver(schedule)
    resize.observe(document.body)
    window.addEventListener('scroll', schedule, {passive:true})
    window.addEventListener('resize', schedule)
    el.addEventListener('pointerenter', replay)
    preference.addEventListener('change', reset)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      el.removeEventListener('pointerenter', replay)
      preference.removeEventListener('change', reset)
    }
  }, [title])

  return <h2 className="section-title" ref={heading} aria-label={title}>
    {Array.from(title, (letter, i) => letter === ' ' ? ' ' :
      <span className="title-letter" key={i} aria-hidden="true">
        <span>{letter}</span><span className="title-code" />
      </span>)}
  </h2>
}
