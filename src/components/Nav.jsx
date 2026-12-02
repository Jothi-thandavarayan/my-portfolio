import { useEffect, useState } from 'react'

const links = [['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['research', 'Research'], ['certifications', 'Certifications'], ['education', 'Education'], ['contact', 'Contact']]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    const onScroll = () => {
      let current = ''
      for (const [id] of links) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < 160) current = id
      }
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = 'contact'
      setActive(current)
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey) }
  }, [])
  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>Jothi T</a>
        <button className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="menu" className={open ? 'menu open' : 'menu'} aria-label="Main">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
