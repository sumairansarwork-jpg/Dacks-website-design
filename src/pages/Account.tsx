import { useState, type FormEvent } from 'react'
import PageHead from '../components/PageHead'
import { useCart } from '../context/CartContext'
import usePageMeta from '../usePageMeta'
import './Pages.css'

export default function Account() {
  usePageMeta('My account – Dacks On Dacks Off')
  const { showToast } = useCart()
  const [errors, setErrors] = useState<{ user?: string; pass?: string }>({})

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const next: typeof errors = {}
    if (!String(f.get('username') ?? '').trim()) next.user = 'Enter your username or email address.'
    if (!String(f.get('password') ?? '')) next.pass = 'Enter your password.'
    setErrors(next)
    if (Object.keys(next).length === 0) showToast('Customer accounts open when the online store goes live.')
  }

  return (
    <>
      <PageHead title="My account" crumbs={[{ label: 'My account' }]} />
      <div className="page-body">
        <div className="wrap acct">
          <form className="acct__form" onSubmit={submit} noValidate>
            <h2>Login</h2>
            <div className="field">
              <label htmlFor="username">Username or email address <span aria-hidden="true">*</span></label>
              <input id="username" name="username" autoComplete="username" required aria-invalid={!!errors.user} aria-describedby={errors.user ? 'username-err' : undefined} />
              {errors.user && <span className="err" id="username-err">{errors.user}</span>}
            </div>
            <div className="field">
              <label htmlFor="password">Password <span aria-hidden="true">*</span></label>
              <input id="password" name="password" type="password" autoComplete="current-password" required aria-invalid={!!errors.pass} aria-describedby={errors.pass ? 'password-err' : undefined} />
              {errors.pass && <span className="err" id="password-err">{errors.pass}</span>}
            </div>
            <label className="acct__remember"><input type="checkbox" name="remember" /> Remember me</label>
            <button className="btn" type="submit">Log in</button>
            <a className="acct__lost" href="mailto:info@dacks-on.com?subject=Password%20reset">Lost your password?</a>
          </form>
        </div>
      </div>
    </>
  )
}
