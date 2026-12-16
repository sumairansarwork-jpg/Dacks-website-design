import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import PageHead from '../components/PageHead'
import { CONTACT } from '../data/site'
import usePageMeta from '../usePageMeta'
import './Pages.css'

type Errs = Partial<Record<'name' | 'phone' | 'email' | 'message', string>>

export default function Enquiry() {
  usePageMeta('Enquiry – Dacks On Dacks Off', 'Get in touch with Dacks On Dacks Off. Phone 0415239234 or email info@dacks-on.com.')
  const [errors, setErrors] = useState<Errs>({})
  const [sent, setSent] = useState(false)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const v = (k: string) => String(f.get(k) ?? '').trim()
    const next: Errs = {}
    if (!v('name')) next.name = 'Enter your name.'
    if (v('phone') && !/^[+\d][\d\s()-]{6,}$/.test(v('phone'))) next.phone = 'Enter a valid phone number, or leave it blank.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) next.email = 'Enter a valid email address, like name@example.com.'
    if (v('message').length < 5) next.message = 'Write a short message so we know how to help.'
    setErrors(next)
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0]
      document.getElementById(`enq-${first}`)?.focus()
      return
    }
    const body = `Name: ${v('name')}\nPhone: ${v('phone') || '—'}\nEmail: ${v('email')}\n\n${v('message')}`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Website enquiry from ${v('name')}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
    e.currentTarget.reset()
  }

  const field = (id: keyof Errs, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="field">
      <label htmlFor={`enq-${id}`}>{label}</label>
      <input id={`enq-${id}`} name={id} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `enq-${id}-err` : undefined} {...props} />
      {errors[id] && <span className="err" id={`enq-${id}-err`}>{errors[id]}</span>}
    </div>
  )

  const info = [
    { k: 'Phone', v: CONTACT.phone, href: CONTACT.phoneHref, c: 'wattle' },
    { k: 'Email', v: CONTACT.email, href: `mailto:${CONTACT.email}`, c: 'galah' },
    { k: 'ABN', v: CONTACT.abn, c: 'sky' },
    { k: 'Location', v: CONTACT.address, c: 'sand' },
  ]

  return (
    <>
      <PageHead title="Enquiry" crumbs={[{ label: 'Enquiry' }]} />
      <div className="page-body">
        <div className="wrap enq">
          <ul className="enq__info">
            {info.map((i, n) => (
              <motion.li
                key={i.k}
                className={`enq__chip enq__chip--${i.c}`}
                initial={{ y: 30, opacity: 0, rotate: n % 2 ? 3 : -3 }}
                animate={{ y: 0, opacity: 1, rotate: n % 2 ? 1 : -1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.15 + n * 0.08 }}
              >
                <span className="enq__k">{i.k}</span>
                {i.href ? <a href={i.href}>{i.v}</a> : <span>{i.v}</span>}
              </motion.li>
            ))}
          </ul>

          <form className="enq__form" onSubmit={submit} noValidate>
            <h2>Send us a message</h2>
            <div className="enq__row">
              {field('name', 'Name', { autoComplete: 'name', required: true })}
              {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel' })}
            </div>
            {field('email', 'Email', { type: 'email', autoComplete: 'email', required: true })}
            <div className="field">
              <label htmlFor="enq-message">Message</label>
              <textarea id="enq-message" name="message" required aria-invalid={!!errors.message} aria-describedby={errors.message ? 'enq-message-err' : undefined} />
              {errors.message && <span className="err" id="enq-message-err">{errors.message}</span>}
            </div>
            <button className="btn" type="submit">Send</button>
            <AnimatePresence>
              {sent && (
                <motion.p className="enq__sent" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  Your email app has opened with the message ready to send. If it didn't open, email us at {CONTACT.email}.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </>
  )
}
