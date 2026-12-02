import { useEffect, useRef, useState } from 'react'
import { resumeUrl } from '../assets.js'

export function Section({ id, title, lead, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <header className="section-head">
          <h2 id={`${id}-h`}>{title}</h2>
          {lead && <p>{lead}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}

export function External({ href, className, children }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

export function Modal({ title, onClose, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (!d.open) d.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = '' }
  }, [])
  return (
    <dialog ref={ref} className="modal" aria-label={title} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div className="modal-body">
        <div className="modal-head">
          <h3>{title}</h3>
          <button className="btn ghost small" onClick={() => ref.current.close()}>Close</button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

async function toBlob(url) {
  if (!url.startsWith('data:')) return (await fetch(url)).blob()
  const bytes = Uint8Array.from(atob(url.split(',')[1]), (c) => c.charCodeAt(0))
  return new Blob([bytes], { type: 'application/pdf' })
}

export function ResumeButton({ className = 'btn primary' }) {
  const [note, setNote] = useState('')
  // Inside a hosted preview that blocks plain downloads, use its save helper.
  const onClick = async (e) => {
    if (!window.claude?.use) return
    e.preventDefault()
    try {
      const downloads = await window.claude.use('downloads')
      if (!downloads) throw new Error('unavailable')
      await downloads.save({ filename: 'Jothi_T_Resume.pdf', data: await toBlob(resumeUrl) })
      setNote('')
    } catch {
      setNote('The resume was not saved.')
    }
  }
  return (
    <>
      <a className={className} href={resumeUrl} download="Jothi_T_Resume.pdf" onClick={onClick}>Download resume</a>
      {note && <span role="status" className="note">{note}</span>}
    </>
  )
}

export function CopyButton({ text, label }) {
  const [state, setState] = useState('Copy')
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setState('Copied') }
    catch { setState('Copy failed') }
    setTimeout(() => setState('Copy'), 2000)
  }
  return <button type="button" className="btn ghost small" onClick={copy} aria-label={`${state} ${label}`}>{state}</button>
}
