import { profile, strengths, skills, competencies, languages } from '../data.js'
import { Section } from './ui.jsx'

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="split">
        <div className="prose">
          <p>I'm a motivated B.Tech Information Technology student at {profile.college}, with a foundation in programming, web development, databases and software engineering.</p>
          <p>My projects range from a live brand website to a voice-analysis machine learning pipeline and an Arduino touchless tap. I'm looking to grow as a software and full stack developer.</p>
          <p className="cgpa">Academic CGPA <strong>{profile.cgpa}</strong></p>
        </div>
        <dl className="strengths">
          {strengths.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
        </dl>
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="Technical skills" lead="Skills marked Basic are ones I'm still building up.">
      <div className="skill-grid">
        {skills.map((s) => (
          <div className="skill-card" key={s.group}>
            <h3>{s.group}</h3>
            <ul>{s.items.map(([n, level]) => <li key={n}><span>{n}</span>{level && <em>{level}</em>}</li>)}</ul>
          </div>
        ))}
      </div>
      <div className="split extras">
        <div>
          <h3>Core competencies</h3>
          <ul className="chips">{competencies.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
        <div>
          <h3>Languages</h3>
          <dl className="langs">{languages.map(([l, p]) => <div key={l}><dt>{l}</dt><dd>{p}</dd></div>)}</dl>
        </div>
      </div>
    </Section>
  )
}

export function Marquee() {
  const words = [...skills.slice(0, 3).flatMap((s) => s.items.map(([n]) => n)), 'Machine Learning', 'Arduino']
  return (
    <div className="marquee" aria-hidden="true">
      <div>{[0, 1, 2, 3].map((k) => <ul key={k}>{words.map((w) => <li key={w}>{w}</li>)}</ul>)}</div>
    </div>
  )
}
