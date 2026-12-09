import { useEffect, useRef, type CSSProperties } from 'react'

const glyphs = '01<>+≡/∗'

export function HeroName({ name }: { name: string }) {
  const heading = useRef<HTMLHeadingElement>(null)
  const dot = useRef<HTMLElement>(null)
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
      dot.current?.classList.remove('converging')
      if (!visible || node?.classList.contains('awaiting-return') || document.hidden || motion.matches || !letters.length) return
      timer = window.setTimeout(() => {
        const index = (previous + 1 + Math.floor(Math.random() * Math.max(1, letters.length - 1))) % letters.length
        previous = index
        const direction = index % 2 ? 1 : -1
        const turn = (degrees: number, lift: number) =>
          `perspective(6em) translateY(${lift}em) rotateY(${direction * degrees}deg)`
        const timing = { duration: 840, easing: 'cubic-bezier(.42,0,.22,1)' }
        animation = letters[index].animate([
          { transform: turn(0, 0) },
          { transform: turn(65, -.055), offset: .23 },
          { transform: turn(180, -.12), color: '#d5fb4a', textShadow: '0 0 .12em #d5fb4a80', offset: .5 },
          { transform: turn(330, -.025), offset: .82 },
          { transform: turn(360, 0) }
        ], timing)
        dot.current?.classList.add('converging')
        animation.onfinish = schedule
      }, 3200 + Math.random() * 3500)
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        visible = entry.isIntersecting
        // Arm the entrance only after the whole name has passed above the viewport.
        if (!visible && entry.boundingClientRect.bottom <= 0) {
          node.classList.add('awaiting-return')
        } else if (entry.intersectionRatio >= 0.5) {
          node.classList.remove('awaiting-return')
        }
      }
      schedule()
    }, { threshold: [0, 0.5] })
    observer.observe(node)
    document.addEventListener('visibilitychange', schedule)
    motion.addEventListener('change', schedule)
    return () => {
      clearTimeout(timer)
      animation?.cancel()
      dot.current?.classList.remove('converging')
      observer.disconnect()
      node.classList.remove('awaiting-return')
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
        })}{line === words.length - 1 && <em className="name-dot" ref={dot} style={{'--delay': index * 43 + 'ms'} as CSSProperties}>
          <span className="dot-core">.</span>
          {['cyan', 'violet', 'amber'].map(color =>
            <span key={color} className={`dot-particle ${color}`}>.</span>
          )}
        </em>}
      </span>
    )}
  </h1>
}
