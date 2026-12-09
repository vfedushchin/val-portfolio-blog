import React, {useRef} from 'react'
import {useScrollDepth} from './useScrollDepth'
import {createRoot} from 'react-dom/client'
import {profile as p} from './profile'
import {Sculpture} from './Sculpture'
import './style.css'

function SectionTitle({children}) {
  return <h2 aria-label={children}>{Array.from(children, (letter, index) =>
    <span key={index} aria-hidden="true" style={{
      '--scatter-x': (index - children.length / 2) * 18 + 'px',
      '--scatter-y': (index % 2 ? 1 : -1) * (36 + index * 4) + 'px',
      '--spin': (index % 2 ? 1 : -1) * (14 + index * 3) + 'deg'
    }}>{letter === ' ' ? '\u00a0' : letter}</span>
  )}</h2>
}

function Portfolio(){
  const mainRef = useRef(null)
  useScrollDepth(mainRef)
  return <><header><a className="brand" href="#top" aria-label="Valeriy Fedushchin, home">vf<span>.</span></a><nav>{['About','Experience','Skills','Contact'].map(title=><a key={title} href={'#'+title.toLowerCase()}>{title}</a>)}</nav></header>
    <main id="top" ref={mainRef}><section className="hero"><div className="intro"><div className="label"><i/>{p.role}</div><h1>{p.name.split(' ')[0]}<br/>{p.name.split(' ')[1]}<em>.</em></h1><p>{p.introduction}</p><a className="cta" href="#experience">Explore my experience</a></div><Sculpture/></section>
    <section className="spread" id="about"><SectionTitle>About</SectionTitle><div><p className="story">{p.about}</p><p>{p.location}</p><p>{p.education}</p><p>{p.languages}</p></div></section>
    <section className="spread" id="experience"><SectionTitle>Experience</SectionTitle><div>{p.experience.map(([company,date,role,body,url],i)=><details key={company} open={i===0}><summary><span className="date">{date}</span><strong>{company}</strong><span className="toggle" aria-hidden="true"/></summary><article><b>{role}</b><p>{body}</p>{url&&<a href={url}>Visit Field Engineer</a>}</article></details>)}</div></section>
    <section className="spread" id="skills"><SectionTitle>Skills</SectionTitle><div>{Object.entries(p.skills).map(([group,skills])=><div className="group" key={group}><h3>{group}</h3><p>{skills}</p></div>)}</div></section><section className="spread" id="contact"><SectionTitle>Get in touch</SectionTitle><div><p className="story">{p.contact}</p><div className="contacts"><a href={'mailto:'+p.email}>{p.email}</a><a href={p.linkedin}>LinkedIn</a></div></div></section></main><footer>{p.name}<a href="#top">Back to top</a></footer></>
}
createRoot(document.getElementById('root')).render(<Portfolio/>)
