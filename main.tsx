import { useRef, useState, type CSSProperties } from 'react'
import {HeroName} from './HeroName'
import {SectionTitle} from './SectionTitle'
import {createRoot} from 'react-dom/client'
import {profile as p} from './profile'
import {Sculpture} from './Sculpture'
import {Portrait} from './Portrait'
import './style.css'

function ProjectPreview({asset, title, onWatch}: {asset: string; title: string; onWatch?: () => void}) {
  const video = useRef<HTMLVideoElement>(null)
  const [requested, setRequested] = useState(false)
  const [playing, setPlaying] = useState(false)

  function start() {
    const player = video.current
    if (!player) return
    if (!player.getAttribute('src')) player.src = `${import.meta.env.BASE_URL}projects/${asset}.mp4`
    setRequested(true)
    void player.play().catch(() => setPlaying(false))
  }

  function stop() {
    video.current?.pause()
    setPlaying(false)
  }

  return <button type="button" className="project-preview"
    aria-label={onWatch ? `Watch ${title} video` : `Play or pause ${title} preview`}
    aria-haspopup={onWatch ? 'dialog' : undefined} aria-pressed={onWatch ? undefined : playing}
    onPointerEnter={event => { if (event.pointerType === 'mouse' && !matchMedia('(prefers-reduced-motion: reduce)').matches) start() }}
    onPointerLeave={event => { if (event.pointerType === 'mouse') stop() }}
    onBlur={stop}
    onClick={() => {
      if (onWatch) {
        stop()
        onWatch()
        return
      }
      if (requested && !video.current?.paused) stop()
      else start()
    }}>
    <img src={`${import.meta.env.BASE_URL}projects/${asset}.webp`} alt="" width="704" height="440" loading="lazy" />
    <video ref={video} muted playsInline loop preload="none" aria-hidden="true"
      onPlaying={() => setPlaying(true)} className={playing ? 'is-playing' : ''} />
    <span className="preview-indicator" aria-hidden="true">{playing && !onWatch ? 'Ⅱ' : '▶'}</span>
  </button>
}

function TrackerProject() {
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const tour = `${import.meta.env.BASE_URL}projects/tracker-tour`

  const pending = useRef<AbortController | null>(null)
  const [notice, setNotice] = useState('')

  function stopTour() {
    pending.current?.abort()
    pending.current = null
    const player = video.current
    if (!player) return
    player.pause()
    if (player.src.startsWith('blob:')) URL.revokeObjectURL(player.src)
    player.removeAttribute('src')
    player.load()
    setNotice('')
  }

  async function watch() {
    const player = video.current
    if (!player || !dialog.current) return
    dialog.current.showModal()
    const request = new AbortController()
    pending.current = request
    const url = `${tour}.mp4`
    // Sites serves the entire MP4 even for byte-range requests. A local Blob
    // gives the native player random access without changing other hosts.
    if (location.hostname.endsWith('.chatgpt.site')) {
      setNotice('Loading video…')
      try {
        const response = await fetch(url, { signal: request.signal })
        if (!response.ok) throw new Error('Video unavailable')
        const file = await response.blob()
        if (request.signal.aborted) return
        player.src = URL.createObjectURL(file)
        setNotice('')
      } catch {
        if (request.signal.aborted) return
        player.src = url
        setNotice('Streaming video. Seeking may be limited.')
      }
    } else {
      player.src = url
    }
    try {
      await player.play()
    } catch {
      if (!request.signal.aborted) {
        setNotice(player.error ? 'Video unavailable. Please try again.' : 'Press play to start.')
        player.focus()
      }
    }
  }

  return <article className="project-card" id="job-application-tracker">
    <div className="project-copy">
      <h3>Job Application Tracker</h3>
      <p>A full-stack app to track applications on a Kanban board, link the résumé you sent and compare interview rates across job boards.</p>
      <p className="project-stack">React · TypeScript · NestJS · PostgreSQL · Prisma · AWS SDK · S3-compatible Storage · Railway</p>
      <p>The NestJS backend uses the AWS SDK for JavaScript v3 to store private PDF résumés in Railway Buckets via its S3-compatible API. PostgreSQL stores the résumé metadata.</p>
      <div className="tracker-actions">
        <ProjectLink href="https://tracker-production-c3f66611.up.railway.app/">Live demo</ProjectLink>
        <button type="button" aria-haspopup="dialog" onClick={watch}>Watch video · 36s</button>
      </div>
    </div>
    <ProjectPreview asset="tracker" title="Job Application Tracker" onWatch={watch} />
    <dialog ref={dialog} className="tracker-tour" aria-labelledby="tracker-title"
      onClose={stopTour}>
      <div className="tour-heading">
        <h3 id="tracker-title">Job Application Tracker</h3>
        <button type="button" onClick={() => dialog.current?.close()}>Close</button>
      </div>
      {notice && <p role="status">{notice}</p>}
      <video ref={video} controls playsInline preload="none" onPlaying={() => setNotice('')} poster={`${tour}.webp`}
        aria-label="Job Application Tracker walkthrough with music and sound effects" />
    </dialog>
  </article>
}

function ProjectLink({href, children}: {href: string; children: string}) {
  const [departing, setDeparting] = useState(false)
  return <a className="project-link" href={href} data-departing={departing}
    onPointerEnter={() => setDeparting(false)}
    onPointerLeave={() => setDeparting(true)}
    onFocus={() => setDeparting(false)}
    onBlur={() => setDeparting(true)}>
    <span className="project-link-matrix" aria-hidden="true">
      {Array.from({length: 57}, (_, index) => (
        <span key={index} style={{
          '--build-delay': ((index * 37) % 220) + 'ms',
          '--pulse-delay': (index % 19 * 46 + Math.floor(index / 19) * 65) + 'ms',
        } as CSSProperties}>{index % 5 === 0 ? '01+'[index % 3] : ''}</span>
      ))}
    </span>
    <span className="project-link-fold" aria-hidden="true"><span /><span /><span /></span>
    <span className="project-link-label">{children}</span>
  </a>
}

function Portfolio(){
  return <><header><a className="brand" href="#top" aria-label="Valeriy Fedushchin, home">vf<span>.</span></a><nav>{['About','Experience','Skills','Projects','Contact'].map(title=><a key={title} href={'#'+title.toLowerCase()}>{title}</a>)}</nav></header>
    <main id="top"><section className="hero"><div className="intro"><div className="label"><i/>{p.role}</div><HeroName name={p.name}/><p>{p.introduction}</p><a className="cta" href="#experience">Explore my experience</a></div><Sculpture/></section>
    <section className="spread" id="about"><SectionTitle>About</SectionTitle><div><p className="story">{p.about}</p><p>{p.location}</p><p>{p.education}</p><p>{p.languages}</p><Portrait name={p.name}/></div></section>
    <section className="spread" id="experience"><SectionTitle>Experience</SectionTitle><div>{p.experience.map(([company,date,role,body,url],i)=><details key={company} open={i===0}><summary><span className="date">{date}</span><strong>{company}</strong><span className="toggle" aria-hidden="true"/></summary><article><b>{role}</b><p>{body}</p>{url&&<a href={url}>Visit Field Engineer</a>}</article></details>)}</div></section>
    <section className="spread" id="skills"><SectionTitle>Skills</SectionTitle><div>{Object.entries(p.skills).map(([group,skills])=><div className="group" key={group}><h3>{group}</h3><p>{skills}</p></div>)}</div></section><section className="spread" id="projects">
      <SectionTitle>Projects</SectionTitle>
      <div className="project-list">
        <TrackerProject />
        <article className="project-card">
          <div className="project-copy">
            <h3>Matter Studio</h3>
            <p>An interactive digital material lab exploring form, surface and sensation.</p>
            <ProjectLink href="https://matter-studio-vf.curvedcycle4096.chatgpt.site/">Explore Matter Studio</ProjectLink>
          </div>
          <ProjectPreview asset="matter" title="Matter Studio" />
        </article>
        <article className="project-card">
          <div className="project-copy">
            <h3>PRISM /001</h3>
            <p>An interactive optical instrument. Rotate it to explore smoked crystal, copper traces and a brass shutter.</p>
            <ProjectLink href="https://orbit-object-001.curvedcycle4096.chatgpt.site/">Explore PRISM /001</ProjectLink>
          </div>
          <ProjectPreview asset="orbit" title="PRISM /001" />
        </article>
        <article className="project-card">
          <div className="project-copy">
            <h3>Afterimage</h3>
            <p>A photographic archive of human memory. Scroll through seven chapters as photographs shift and overlap.</p>
            <ProjectLink href="https://afterimage-vf.curvedcycle4096.chatgpt.site/">Explore Afterimage</ProjectLink>
          </div>
          <ProjectPreview asset="afterimage" title="Afterimage" />
        </article>
        <article className="project-card">
          <div className="project-copy">
            <h3>Roomly</h3>
            <p>An interactive calendar for checking meeting room availability and booking a time slot.</p>
            <ProjectLink href="https://vfedushchin.github.io/meeting-room-booking/">Explore Roomly</ProjectLink>
          </div>
          <ProjectPreview asset="roomly" title="Roomly" />
        </article>
      </div>
    </section><section className="spread" id="contact"><SectionTitle>Get in touch</SectionTitle><div><p className="story">{p.contact}</p><div className="contacts"><a href={'mailto:'+p.email}>{p.email}</a><a href={p.linkedin}>LinkedIn</a></div></div></section></main><footer>{p.name}<a href="#top">Back to top</a></footer></>
}
const root = document.getElementById('root')
if (!root) throw new Error('Missing portfolio root')
createRoot(root).render(<Portfolio/>)
