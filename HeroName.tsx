import { useEffect, useRef, type CSSProperties } from 'react'

const glyphs = '01<>+≡/∗'

export function HeroName({ name }: { name: string }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const node = heading.current
    if (!node) return
    const letters = Array.from(node.querySelectorAll<HTMLElement>('.name-letter'))
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let timer: number
    let visible = false
    let previous = -1
    let animation: Animation | undefined

    function schedule() {
      clearTimeout(timer)
      animation?.cancel()
      if (!visible || document.hidden || motion.matches || !letters.length) return
      timer = window.setTimeout(() => {
        const index = (previous + 1 + Math.floor(Math.random() * Math.max(1, letters.length - 1))) % letters.length
        previous = index
        animation = letters[index].animate([
          { transform: 'none' },
          { transform: 'translate(2px,-1px) skewX(-7deg)', textShadow: '-2px 0 #d5fb4a', offset: .22 },
          { transform: 'translateX(-1px)', offset: .48 },
          { transform: 'none' }
        ], { duration: 230, easing: 'steps(2,end)' })
        animation.onfinish = schedule
      }, 3200 + Math.random() * 3500)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      schedule()
    })
    observer.observe(node)
    document.addEventListener('visibilitychange', schedule)
    motion.addEventListener('change', schedule)
    return () => {
      clearTimeout(timer)
      animation?.cancel()
      observer.disconnect()
      document.removeEventListener('visibilitychange', schedule)
      motion.removeEventListener('change', schedule)
    }
  }, [name])

  let index = 0
  return <h1 ref={heading} className="hero-name" aria-label={name}>
    {name.trim().split(/\s+/).map((word, line, words) =>
      <span className="name-line" key={line} aria-hidden="true">
        {Array.from(word, letter => {
          const i = index++
          return <span key={i} className="name-letter" style={{'--delay': i * 43 + 'ms'} as CSSProperties}>
            <span className="name-face">{letter}</span>
            <span className="name-signal">{glyphs[(i * 5) % glyphs.length]}</span>
          </span>
        })}{line === words.length - 1 && <em>...</em>}
      </span>
    )}
  </h1>
}
