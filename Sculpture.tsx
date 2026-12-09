import {useEffect, useRef, useState} from 'react'

// Project a twisted stack of elliptical rings onto a two-dimensional canvas.
export function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [moving, setMoving] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const angle = useRef(0)
  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return
    const el = element
    const ctx = context
    let frame = 0
    let previous: number | undefined
    let dragX: number | null = null
    let visible = true
    function draw(time: number) {
      const {width:w,height:h} = el.getBoundingClientRect()
      const ratio = Math.min(devicePixelRatio,2)
      if(el.width !== Math.round(w*ratio) || el.height !== Math.round(h*ratio)) {
        el.width = Math.round(w*ratio); el.height = Math.round(h*ratio)
      }
      ctx.setTransform(ratio,0,0,ratio,0,0)
      ctx.clearRect(0,0,w,h)
      if(moving && previous && dragX == null) angle.current += Math.min(time-previous,40)*0.00019
      previous=time
      const scale=Math.min(w,h)*0.34
      for(let i=0;i<83;i++) {
        const v=i/82, y=(v-.5)*2.12
        const twist=v*2.85+angle.current
        ctx.beginPath()
        for(let j=0;j<=140;j++) {
          const t=j*Math.PI/70
          const a=Math.cos(t)*(0.87+0.11*Math.cos(v*6.28)), b=Math.sin(t)*0.46
          const x=a*Math.cos(twist)-b*Math.sin(twist), z=a*Math.sin(twist)+b*Math.cos(twist)
          const py=y*.85+z*.45
          const px=w*.5+(x*.93-py*.37)*scale, cy=h*.5+(x*.37+py*.93)*scale
          if(j===0)ctx.moveTo(px,cy); else ctx.lineTo(px,cy)
        }
        ctx.strokeStyle='hsl('+(68+v*13)+' 96% '+(47+v*25)+'%)'; ctx.lineWidth=1.15;ctx.stroke()
      }
    }
    function tick(t: number){draw(t);if(moving && visible)frame=requestAnimationFrame(tick)}
    function restart(){cancelAnimationFrame(frame);previous=undefined;if(visible)frame=requestAnimationFrame(tick)}
    const resize=new ResizeObserver(restart);resize.observe(el)
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;restart()});observer.observe(el)
    const down=(e: PointerEvent)=>{dragX=e.clientX;el.setPointerCapture(e.pointerId)}
    const move=(e: PointerEvent)=>{if(dragX!=null){angle.current+=(e.clientX-dragX)*.015;dragX=e.clientX;draw(performance.now())}}
    const up=()=>{dragX=null}
    el.onpointerdown=down;el.onpointermove=move;el.onlostpointercapture=up
    return ()=>{resize.disconnect();observer.disconnect();cancelAnimationFrame(frame);el.onpointerdown=el.onpointermove=el.onlostpointercapture=null}
  },[moving])
  return <figure><canvas ref={canvas} role="img" aria-label="Lime wire sculpture formed by rotating elliptical contours"/><figcaption><span>Drag to rotate</span><button onClick={()=>setMoving(!moving)}>{moving?'Pause motion':'Play motion'}</button></figcaption></figure>
}
