import { Link } from 'react-router-dom'
import Logo from './Logo'
import { CONTACT } from '../data/site'
import { useHashNav } from './Header'
import './Footer.css'

const icons: Record<string, React.JSX.Element> = {
  Facebook: <path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V9c0-.6.4-1 1-1z" />,
  Instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="17.2" cy="6.8" r="1.3" />
    </>
  ),
  TikTok: <path d="M16.5 3c.4 2.3 1.9 3.8 4 4v3.3c-1.5 0-2.9-.4-4-1.1v6.3a5.8 5.8 0 1 1-5.8-5.8c.3 0 .6 0 .9.1v3.4a2.5 2.5 0 1 0 1.6 2.3V3h3.3z" />,
}

export default function Footer() {
  const hashNav = useHashNav()
  const year = new Date().getFullYear()
  return (
    <footer className="ftr">
      <div className="wrap ftr__grid">
        <div className="ftr__brand">
          <Link to="/" aria-label="Dacks On Dacks Off — home" className="ftr__logo">
            <Logo stacked />
          </Link>
          <p className="ftr__tag">The hilarious Aussie slang game that gets everyone talking.</p>
        </div>

        <nav className="ftr__col" aria-label="Quick links">
          <h2>Quick Links</h2>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/faqs">FAQs</Link></li>
            <li><Link to="/enquiry">Enquiry</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/#koalas" onClick={hashNav('/#koalas')}>Koalas</Link></li>
            <li><Link to="/my-account">My account</Link></li>
          </ul>
        </nav>

        <div className="ftr__col">
          <h2>Contact Us</h2>
          <ul className="ftr__contact">
            <li><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
            <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li>ABN: {CONTACT.abn}</li>
            <li>{CONTACT.address}</li>
          </ul>
          <ul className="ftr__social">
            {CONTACT.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">{icons[s.label]}</svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="ftr__base">
        <div className="wrap ftr__baseinner">
          <p>© All Rights Reserved {year}</p>
          <p>
            Designed And Developed By{' '}
            <a href="https://graphicaproartistry.com.au/" target="_blank" rel="noopener noreferrer">Graphica Pro Artistry</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
