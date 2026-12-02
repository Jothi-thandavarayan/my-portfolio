import { useEffect } from 'react'

// Pointer-following light on cards, plus a gentle 3D tilt on project cards.
export default function Motion() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    let last
    const reset = () => { last?.style.removeProperty('--rx'); last?.style.removeProperty('--ry') }
    const move = (e) => {
      const card = e.target.closest?.('.project, .skill-card, .cert, .paper, .contact-form')
      if (card !== last) { reset(); last = card }
      if (!card) return
      const r = card.getBoundingClientRect()
      const x = e.clientX - r.left, y = e.clientY - r.top
      card.style.setProperty('--x', `${x}px`)
      card.style.setProperty('--y', `${y}px`)
      if (card.classList.contains('project')) {
        card.style.setProperty('--rx', `${(0.5 - y / r.height) * 4}deg`)
        card.style.setProperty('--ry', `${(x / r.width - 0.5) * 4}deg`)
      }
    }
    document.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', reset)
    return () => {
      document.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', reset)
    }
  }, [])
  return (
    <>
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="progress" aria-hidden="true" />
    </>
  )
}
