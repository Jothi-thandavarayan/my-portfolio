import Motion from './components/Motion.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import { About, Skills, Marquee } from './components/About.jsx'
import Projects from './components/Projects.jsx'
import { Research, Certifications, Education } from './components/Records.jsx'
import Contact from './components/Contact.jsx'
import { profile } from './data.js'
import { External } from './components/ui.jsx'

export default function App() {
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Motion />
      <Nav />
      <main>
        <Hero />
        <About />
        <Marquee />
        <Skills />
        <Projects />
        <Research />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap footer-row">
          <div><strong>{profile.name}</strong><p>{profile.degree}, {profile.college}</p></div>
          <div className="actions">
            {profile.email && <a className="textlink" href={`mailto:${profile.email}`}>Email</a>}
            <External className="textlink" href={profile.linkedin}>LinkedIn</External>
            <a className="textlink" href="#home">Back to top</a>
          </div>
          <p className="copy">© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </footer>
    </>
  )
}
