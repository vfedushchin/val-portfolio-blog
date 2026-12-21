import {useEffect, useRef, useState, type CSSProperties, type PointerEvent} from 'react'

const columns = 10
const rows = 8
const tiles = Array.from({length: columns * rows}, (_, index) => ({
  x: index % columns,
  y: Math.floor(index / columns),
  delay: Math.floor(index / columns) * 55 + (index * 71 % 170),
  spread: (index * 37 % 110) - 55
}))

export function Portrait({name}: {name: string}) {
  const figure = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [shimmer, setShimmer] = useState(false)
  useEffect(() => {
    const element = figure.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(wasVisible => entry.isIntersecting && (wasVisible || entry.intersectionRatio >= .24))
    }, {threshold: [0, .24]})
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!visible || !loaded) return
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    let timer: number
    function schedule() {
      clearTimeout(timer)
      setShimmer(false)
      if (document.hidden || preference.matches) return
      timer = window.setTimeout(() => {
        setShimmer(true)
        timer = window.setTimeout(schedule, 1250)
      }, 4200 + Math.random() * 3600)
    }
    schedule()
    preference.addEventListener('change', schedule)
    document.addEventListener('visibilitychange', schedule)
    return () => {
      clearTimeout(timer)
      setShimmer(false)
      preference.removeEventListener('change', schedule)
      document.removeEventListener('visibilitychange', schedule)
    }
  }, [visible, loaded])

  function tilt(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--tilt-x', ((.5 - (event.clientY - box.top) / box.height) * 8) + 'deg')
    event.currentTarget.style.setProperty('--tilt-y', (((event.clientX - box.left) / box.width - .5) * 10) + 'deg')
  }

  return <figure className={shimmer ? 'portrait portrait-shimmer' : 'portrait'} ref={figure} onPointerMove={tilt} onPointerLeave={({currentTarget}) => {
    currentTarget.style.removeProperty('--tilt-x')
    currentTarget.style.removeProperty('--tilt-y')
  }}>
    <div className="portrait-stage" data-assembled={visible && loaded}>
      <img src={`${import.meta.env.BASE_URL}portrait.webp`} alt={name} width="1024" height="866" onLoad={() => setLoaded(true)} />
      {visible && loaded && <div className="portrait-mosaic" aria-hidden="true">
        {tiles.map(({x, y, delay, spread}, index) =>
          <span className={y === rows - 1 ? 'portrait-tile portrait-tile-edge' : 'portrait-tile'} key={index} style={{
            '--x': x, '--y': y, '--delay': delay + 'ms', '--spread': spread + 'px',
            '--lift': ((y - 3.5) * 13 + spread * .3) + 'px',
            '--flip': (spread > 0 ? 108 : -108) + 'deg',
          } as CSSProperties}>
            <span />
          </span>
        )}
      </div>}
    </div>
    <div className="portrait-base" aria-hidden="true" />
  </figure>
}
