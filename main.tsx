import { useState, type CSSProperties } from 'react'
import {HeroName} from './HeroName'
import {SectionTitle} from './SectionTitle'
import {createRoot} from 'react-dom/client'
import {profile as p} from './profile'
import {Sculpture} from './Sculpture'
import {Portrait} from './Portrait'
import './style.css'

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
          '--scatter-x': ((index % 19 - 9) * 2 + (index * 11 % 9) - 4) + 'px',
          '--scatter-y': ((index < 19 ? -1 : 1) * (9 + index * 7 % 19)) + 'px',
          '--scatter-delay': (index * 29 % 105) + 'ms',
        } as CSSProperties}>{index % 5 === 0 ? '01+'[index % 3] : ''}</span>
      ))}
    </span>
    <span className="project-link-label">{children}</span>
  </a>
}

function Portfolio(){
  return <><header><a className="brand" href="#top" aria-label="Valeriy Fedushchin, home">vf<span>.</span></a><nav>{['About','Experience','Skills','Contact'].map(title=><a key={title} href={'#'+title.toLowerCase()}>{title}</a>)}</nav></header>
    <main id="top"><section className="hero"><div className="intro"><div className="label"><i/>{p.role}</div><HeroName name={p.name}/><p>{p.introduction}</p><a className="cta" href="#experience">Explore my experience</a></div><Sculpture/></section>
    <section className="spread" id="about"><SectionTitle>About</SectionTitle><div><p className="story">{p.about}</p><p>{p.location}</p><p>{p.education}</p><p>{p.languages}</p><Portrait name={p.name}/></div></section>
    <section className="spread" id="experience"><SectionTitle>Experience</SectionTitle><div>{p.experience.map(([company,date,role,body,url],i)=><details key={company} open={i===0}><summary><span className="date">{date}</span><strong>{company}</strong><span className="toggle" aria-hidden="true"/></summary><article><b>{role}</b><p>{body}</p>{url&&<a href={url}>Visit Field Engineer</a>}</article></details>)}</div></section>
    <section className="spread" id="skills"><SectionTitle>Skills</SectionTitle><div>{Object.entries(p.skills).map(([group,skills])=><div className="group" key={group}><h3>{group}</h3><p>{skills}</p></div>)}</div></section><section className="spread" id="projects">
      <SectionTitle>Projects</SectionTitle>
      <div className="project-list">
        <article className="project-card">
          <h3>Matter Studio</h3>
          <p>An interactive digital material lab exploring form, surface and sensation.</p>
          <ProjectLink href="https://matter-studio-vf.curvedcycle4096.chatgpt.site/">Explore Matter Studio</ProjectLink>
        </article>
        <article className="project-card">
          <h3>Orbit Object</h3>
          <p>An interactive study in motion, form and digital space.</p>
          <ProjectLink href="https://orbit-object-001.curvedcycle4096.chatgpt.site/">Explore Orbit Object</ProjectLink>
        </article>
      </div>
    </section><section className="spread" id="contact"><SectionTitle>Get in touch</SectionTitle><div><p className="story">{p.contact}</p><div className="contacts"><a href={'mailto:'+p.email}>{p.email}</a><a href={p.linkedin}>LinkedIn</a></div></div></section></main><footer>{p.name}<a href="#top">Back to top</a></footer></>
}
const root = document.getElementById('root')
if (!root) throw new Error('Missing portfolio root')
createRoot(root).render(<Portfolio/>)
