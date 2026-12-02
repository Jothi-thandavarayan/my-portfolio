import { useState } from 'react'
import { profile, USE_NETLIFY_FORMS } from '../data.js'
import { Section, External, CopyButton, ResumeButton } from './ui.jsx'

const empty = { name: '', email: '', subject: '', message: '' }

export function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name (at least 2 characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a complete email address.'
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject (at least 3 characters).'
  if (v.message.trim().length < 10) e.message = 'Write a message of at least 10 characters.'
  return e
}

function Field({ id, label, values, errors, onChange, area, ...rest }) {
  const Tag = area ? 'textarea' : 'input'
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Tag id={id} name={id} value={values[id]} onChange={onChange} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-e` : undefined} {...rest} />
      {errors[id] && <span className="error" id={`${id}-e`}>{errors[id]}</span>}
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)
  const { email, phone, linkedin } = profile
  const draft = `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`
  const mailto = `mailto:${email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(draft)}`

  const onChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value })
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: undefined })
    setStatus('')
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return document.getElementById(first).focus()
    if (!USE_NETLIFY_FORMS) {
      if (email) window.location.href = mailto
      return setStatus('draft')
    }
    setSending(true)
    try {
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ 'form-name': 'contact', ...values }).toString() })
      if (!res.ok) throw new Error(res.status)
      setValues(empty); setStatus('sent')
    } catch {
      setStatus('failed')
    } finally {
      setSending(false)
    }
  }

  const props = { values, errors, onChange }
  const rows = [email && ['Email', email, `mailto:${email}`], ['Phone', phone, `tel:${phone.replace(/\s/g, '')}`]].filter(Boolean)
  const submit = USE_NETLIFY_FORMS ? (sending ? 'Sending…' : 'Send message') : email ? 'Create email draft' : 'Prepare message'
  return (
    <Section id="contact" title="Get in touch" lead="I'm interested in software and full stack developer opportunities.">
      <div className="split">
        <div>
          <ul className="contact-list">
            {rows.map(([k, v, href]) => <li key={k}><div><span>{k}</span><a href={href}>{v}</a></div><CopyButton text={v} label={k} /></li>)}
            <li><div><span>Location</span><p>Tamil Nadu, India</p></div></li>
          </ul>
          <div className="actions">
            {email && <a className="btn primary" href={`mailto:${email}`}>Email me</a>}
            <External className="btn ghost" href={linkedin}>Open LinkedIn</External>
            <ResumeButton className="btn ghost" />
          </div>
        </div>
        <form className="contact-form" onSubmit={onSubmit} noValidate>
          <Field id="name" label="Your name" autoComplete="name" {...props} />
          <Field id="email" label="Your email" type="email" autoComplete="email" {...props} />
          <Field id="subject" label="Subject" {...props} />
          <Field id="message" label="Message" area rows="5" {...props} />
          <button className="btn primary" disabled={sending}>{submit}</button>
          <div role="status" className="form-status">
            {status === 'sent' && <p>Message sent. Thank you.</p>}
            {status === 'failed' && <p>The message was not sent. Please contact me on <External className="textlink" href={linkedin}>LinkedIn</External>.</p>}
            {status === 'draft' && <>
              <p>{email ? 'Send the draft from your email app. If nothing opened, copy it below.' : 'Your message is ready but has not been sent. Copy it and send it to me on LinkedIn.'}</p>
              <div className="actions"><CopyButton text={`Subject: ${values.subject}\n${draft}`} label="message" /><External className="textlink" href={linkedin}>Open LinkedIn</External></div>
            </>}
          </div>
        </form>
      </div>
    </Section>
  )
}
