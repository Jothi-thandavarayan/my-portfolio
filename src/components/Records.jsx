import { useState } from 'react'
import { certificates, publication, education } from '../data.js'
import { certificate } from '../assets.js'
import { Section, External, Modal } from './ui.jsx'

export function Research() {
  return (
    <Section id="research" title="Research and publications">
      <article className="paper">
        <p className="venue">{publication.venue}</p>
        <h3>{publication.title}</h3>
        <p>{publication.description}</p>
        <dl>
          <div><dt>Role</dt><dd>{publication.role}</dd></div>
          <div><dt>Related project</dt><dd><a className="textlink" href="#projects">Sakhi application</a></dd></div>
          <div><dt>Areas</dt><dd>Healthcare informatics, voice analysis, signal processing</dd></div>
        </dl>
        {publication.link && <External className="btn primary" href={publication.link}>Read the paper</External>}
      </article>
    </Section>
  )
}

export function Certifications() {
  const [open, setOpen] = useState(null)
  return (
    <Section id="certifications" title="Certifications">
      <div className="cert-grid">
        {certificates.map((c) => {
          const f = certificate(c.file)
          return (
            <article className="cert" key={c.file}>
              {f && !f.pdf
                ? <button className="cert-thumb" onClick={() => setOpen({ ...c, ...f })} aria-label={`Preview ${c.title}`}><img src={f.url} alt="" loading="lazy" /></button>
                : <div className="cert-thumb empty">{f ? 'PDF certificate' : 'Certificate copy not yet uploaded'}</div>}
              <div className="cert-body">
                <h3>{c.title}</h3>
                <p className="subtitle">{c.by}</p>
                <p>{c.focus}</p>
                {f && <button className="btn ghost small" onClick={() => setOpen({ ...c, ...f })}>View certificate</button>}
              </div>
            </article>
          )
        })}
      </div>
      {open && (
        <Modal title={open.title} onClose={() => setOpen(null)}>
          {open.pdf ? <iframe className="cert-full" src={open.url} title={open.title} /> : <img className="cert-image" src={open.url} alt={`${open.title} certificate`} />}
          <a className="textlink" href={open.url} target="_blank" rel="noopener noreferrer">Open in a new tab</a>
        </Modal>
      )}
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="timeline">
        {education.map((e) => (
          <li key={e.title}>
            <div><h3>{e.title}</h3><p>{e.place}</p><p className="subtitle">{e.when}</p></div>
            <strong>{e.score}</strong>
          </li>
        ))}
      </ol>
    </Section>
  )
}
