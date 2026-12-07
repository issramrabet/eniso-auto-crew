import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { divisions } from '../data/divisions.js'
import { useLang } from '../context/LangContext.jsx'
import './Join.css'

// 1. Go to https://formspree.io and sign up with issramrabet@gmail.com
// 2. Click "New Form", then copy its link (looks like https://formspree.io/f/abcdwxyz)
// 3. Paste it below. Every registration will be emailed to you.
const FORM_ENDPOINT = 'https://formspree.io/f/xkjolppj'

const EMPTY = { firstName: '', lastName: '', email: '', filiere: '', message: '', divisions: [] }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Join() {
  const { t, tr, lang } = useLang()
  const videoRef = useRef(null)
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sending | sent | invalid | bad-email | error | config-error

  useEffect(() => {
    videoRef.current?.play().catch(() => {
      // autoplay was blocked — browser will just show the first frame
    })
  }, [])

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  function toggleDivision(id) {
    setForm((f) => ({
      ...f,
      divisions: f.divisions.includes(id) ? f.divisions.filter((d) => d !== id) : [...f.divisions, id],
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const data = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      filiere: form.filiere.trim(),
    }

    if (!data.firstName || !data.lastName || !data.email || !data.filiere) {
      setStatus('invalid')
      return
    }
    if (!EMAIL_RE.test(data.email)) {
      setStatus('bad-email')
      return
    }
    if (FORM_ENDPOINT.includes('YOUR_FORM_ID')) {
      setStatus('config-error')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          // readable in the notification email (always in English so you can sort them)
          divisions: form.divisions.map((id) => divisions.find((d) => d.id === id).name.en).join(', ') || '—',
          message: form.message.trim() || '—',
          siteLanguage: lang,
          submittedAt: new Date().toISOString(),
        }),
      })

      if (!res.ok) throw new Error('Request failed')

      setStatus('sent')
      setForm(EMPTY)
    } catch {
      setStatus('error')
    }
  }

  const messages = {
    invalid: ['error', t('join.invalid')],
    'bad-email': ['error', t('join.badEmail')],
    error: ['error', t('join.error')],
    'config-error': ['error', t('join.configError')],
    sent: ['ok', t('join.ok')],
  }
  const message = messages[status]

  return (
    <section id="join" className="join video-background-wrapper on-dark">
      <video ref={videoRef} className="video-background" autoPlay muted loop playsInline>
        <source src="/images/video2.mp4" type="video/mp4" />
      </video>
      <div className="join__overlay" />

      <div className="container join__inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="join__intro"
        >
          <h2 className="section-heading join__title">{t('join.title')}</h2>
          <p className="join__text">{t('join.text')}</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="join__form"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="join__row">
            <input
              className="join__input"
              placeholder={t('join.firstName')}
              aria-label={t('join.firstName')}
              autoComplete="given-name"
              value={form.firstName}
              onChange={update('firstName')}
            />
            <input
              className="join__input"
              placeholder={t('join.lastName')}
              aria-label={t('join.lastName')}
              autoComplete="family-name"
              value={form.lastName}
              onChange={update('lastName')}
            />
          </div>
          <input
            className="join__input"
            type="email"
            placeholder={t('join.email')}
            aria-label={t('join.email')}
            autoComplete="email"
            value={form.email}
            onChange={update('email')}
          />
          <input
            className="join__input"
            list="filiere-options"
            placeholder={t('join.filiere')}
            aria-label={t('join.filiere')}
            value={form.filiere}
            onChange={update('filiere')}
          />
          <datalist id="filiere-options">
            <option value="Génie Mécanique" />
            <option value="Génie Informatique" />
            <option value="Génie Électrique" />
            <option value="Génie Civil" />
            <option value="Génie Industriel" />
          </datalist>

          <fieldset className="join__divisions">
            <legend>{t('join.divisions')}</legend>
            <div className="join__chips">
              {divisions.map((d) => (
                <label key={d.id} className="chip">
                  <input type="checkbox" checked={form.divisions.includes(d.id)} onChange={() => toggleDivision(d.id)} />
                  <span>{tr(d.short)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <textarea
            className="join__input join__textarea"
            rows="3"
            placeholder={t('join.message')}
            aria-label={t('join.message')}
            value={form.message}
            onChange={update('message')}
          />

          <button className="btn btn-primary join__submit" disabled={status === 'sending' || status === 'sent'}>
            {status === 'sending' ? t('join.sending') : status === 'sent' ? t('join.sent') : t('join.submit')}
          </button>

          <span className={`join__status ${message ? `join__status--${message[0]}` : ''}`} role="status" aria-live="polite">
            {message ? message[1] : ''}
          </span>
        </motion.form>
      </div>
    </section>
  )
}
