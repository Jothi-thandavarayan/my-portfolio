import { useState } from 'react'
import { filters, projects } from '../data.js'
import { image } from '../assets.js'
import { Section, External, Modal } from './ui.jsx'

const range = (n) => Array.from({ length: n }, (_, i) => i)

function Art({ kind }) {
  if (kind === 'voice') return <div className="art voice">{range(36).map((i) => <i key={i} style={{ height: `${14 + Math.abs(Math.sin(i * 0.7) * Math.sin(i * 0.19)) * 62}%` }} />)}</div>
  if (kind === 'parking') return <div className="art parking">{range(12).map((i) => <i key={i} className={[1, 4, 6, 11].includes(i) ? 'taken' : ''} />)}</div>
  if (kind === 'tap') return <div className="art tap"><i /><i /><i /><b /></div>
  return <div className="art water"><span>Website preview placeholder</span></div>
}

function Preview({ p }) {
  const shot = p.image && image(p.image)
  return shot ? <div className="art"><img src={shot.url} alt={`Preview of ${p.title}`} loading="lazy" /></div> : <Art kind={p.art} />
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(null)
  const shown = projects.filter((p) => filter === 'All' || p.tags.includes(filter))
  return (
    <Section id="projects" title="Projects" lead="Filter by technology, or open a project for its details.">
      <div className="filters" role="group" aria-label="Filter projects by technology">
        {filters.map((f) => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}
      </div>
      <p className="sr" role="status">{shown.length} projects shown</p>
      <div className="project-grid">
        {shown.map((p) => (
          <article className="project" key={p.id}>
            {p.live
              ? <External className="preview" href={p.live}><Preview p={p} /><span className="sr">Open the live website for {p.title}</span></External>
              : <button className="preview" onClick={() => setOpen(p)} aria-label={`View details of ${p.title}`}><Preview p={p} /></button>}
            <div className="project-body">
              <h3>{p.title}</h3>
              <p className="subtitle">{p.subtitle}</p>
              <p>{p.description}</p>
              {p.tech.length > 0 && <ul className="tech" aria-label="Technologies">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>}
              <div className="actions">
                {p.live && <External className="btn primary small" href={p.live}>Live website</External>}
                <button className="btn ghost small" onClick={() => setOpen(p)}>View details</button>
                {p.research && <a className="textlink" href="#research">See the research</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
      {open && (
        <Modal title={open.title} onClose={() => setOpen(null)}>
          <p className="subtitle">{open.subtitle}</p>
          <p>{open.description}</p>
          <ul className="points">{open.points.map((x) => <li key={x}>{x}</li>)}</ul>
          {open.tech.length > 0 && <p><strong>Technologies:</strong> {open.tech.join(', ')}</p>}
          {open.live && <External className="btn primary" href={open.live}>Live website</External>}
        </Modal>
      )}
    </Section>
  )
}
