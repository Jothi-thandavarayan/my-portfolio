import { profile } from '../data.js'
import { image } from '../assets.js'
import { External, ResumeButton } from './ui.jsx'

const bars = Array.from({ length: 72 }, (_, i) => 18 + Math.round(Math.abs(Math.sin(i * 0.42) * Math.cos(i * 0.13)) * 82))

export default function Hero() {
  const photo = image('profile')
  return (
    <div id="home" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1>Hi, I'm Jothi T</h1>
          <p className="headline">{profile.headline.map((r, i) => <span key={r} style={{ animationDelay: `${i * 3}s` }}>{r}</span>)}</p>
          <p className="intro">{profile.intro}</p>
          <div className="actions">
            <a className="btn primary" href="#projects">View projects</a>
            <ResumeButton className="btn ghost" />
            <a className="btn ghost" href="#contact">Contact me</a>
            <External className="textlink" href={profile.linkedin}>LinkedIn profile</External>
          </div>
        </div>
        <figure className="portrait">
          <div className="frame">
            {photo ? <img src={photo.url} alt="Portrait of Jothi T" width="640" height="768" fetchPriority="high" />
              : <div className="placeholder" role="img" aria-label="Profile photo placeholder"><span className="monogram">JT</span><span>Profile photo</span></div>}
          </div>
          <figcaption>{profile.degree}<br />{profile.location}</figcaption>
        </figure>
      </div>
      <div className="wrap">
        <div className="wave" aria-hidden="true">
          {bars.map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${(i % 18) * -0.17}s` }} />)}
        </div>
        <ul className="glance" aria-label="At a glance">
          <li><a href="#education"><strong>{profile.cgpa}</strong><span>CGPA, B.Tech IT</span></a></li>
          <li><a href="#projects"><strong>4 projects</strong><span>Web, machine learning and IoT</span></a></li>
          <li><a href="#research"><strong>IEEE research</strong><span>Co-author, voice analysis</span></a></li>
          <li><a href="#skills"><strong>Python, SQL</strong><span>Plus HTML and CSS</span></a></li>
        </ul>
      </div>
    </div>
  )
}
