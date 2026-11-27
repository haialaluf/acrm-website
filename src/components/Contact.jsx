import { useState } from 'react'
import { Label, Split, Arrow, delay } from './bits.jsx'
import { useCopy } from '../i18n/index.js'
import { EMAIL, FORM_ENDPOINT } from '../content/links.js'

/** The order the answers are written out in, in the email fallback. */
const ORDER = ['fullName', 'email', 'phone', 'source']

/**
 * "Get in touch": a short form every contact button on the page leads to.
 * With FORM_ENDPOINT set it posts the answers to that form service; until
 * then it opens the visitor's email app with the message written out.
 */
export default function Contact() {
  const { contact: c } = useCopy()
  const f = c.fields
  // idle → sending → sent, or error; 'mailed' when the email app took over.
  const [status, setStatus] = useState('idle')

  async function onSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    if (data._gotcha) return // the hidden field only bots fill in
    delete data._gotcha
    // Which page the lead came from, on pages that name one (an offer page).
    if (c.source) data.source = c.source

    if (!FORM_ENDPOINT) {
      const body = ORDER.filter((k) => data[k]).map((k) => `${f[k].label}: ${data[k]}`).join('\n')
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(c.mailSubject)}&body=${encodeURIComponent(body)}`
      setStatus('mailed')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: c.mailSubject, _replyto: data.email }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const done = status === 'sent' || status === 'mailed'
  const doneCopy = status === 'mailed' ? c.mailed : c.sent

  return (
    <section className="screen" id="contact" data-theme="light" style={{ borderTop: '1px solid var(--rule)' }}>
      <div className="wrap">
        <div className="split top">
          <div className="ct-side">
            <Label text={c.label} />
            <Split text={c.title} />
            <p className="lede" data-rv="" style={delay('.2s')}>
              {c.lede}
            </p>
          </div>

          <div className="ct-card" data-rv="" style={delay('.1s')}>
            {done ? (
              <div className="ct-done" role="status">
                <span className="ct-check" aria-hidden="true">
                  ✓
                </span>
                <h3>{doneCopy.title}</h3>
                <p>{doneCopy.body}</p>
                {status === 'sent' && (
                  <a className="btn btn-solid btn-sm" href={c.sent.cta.href} data-cta="contact-trial">
                    {c.sent.cta.label} <Arrow />
                  </a>
                )}
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <h3>{c.card}</h3>
                <p className="ct-sub">{c.required}</p>

                <Field name="fullName" autoComplete="name" required {...f.fullName} />
                <div className="ct-grid">
                  <Field name="email" type="email" autoComplete="email" dir="ltr" required {...f.email} />
                  <Field name="phone" type="tel" autoComplete="tel" dir="ltr" required {...f.phone} />
                </div>
                {/* Hidden from people; a bot that fills it in is ignored. */}
                <input className="ct-trap" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />

                <button className="btn btn-solid ct-send" type="submit" disabled={status === 'sending'} data-cta="contact-send">
                  {status === 'sending' ? c.sending : c.submit} <Arrow />
                </button>
                {status === 'error' && (
                  <p className="ct-err" role="alert">
                    {c.error}
                  </p>
                )}
                <p className="ct-fine">
                  {c.privacy.before}
                  <a href="/privacy.html">{c.privacy.link}</a>
                  {c.privacy.after}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/** One labelled text input; a * after the label when it's required. */
function Field({ label, placeholder, required, ...input }) {
  return (
    <label className="ct-field">
      <span className="ct-label">
        {label} {required && <em>*</em>}
      </span>
      <input placeholder={placeholder} required={required} {...input} />
    </label>
  )
}
