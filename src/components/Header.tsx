import { useEffect, useState, type MouseEvent } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import Logo from './Logo'
import { NAV, TOPBAR } from '../data/site'
import { useCart } from '../context/CartContext'
import { scrollToId, stopScroll } from './SmoothScroll'
import './Header.css'

export function useHashNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  return (to: string, after?: () => void) => (e: MouseEvent) => {
    after?.()
    if (to.startsWith('/#') && pathname === '/') {
      e.preventDefault()
      const id = to.slice(2)
      window.history.replaceState(null, '', `${import.meta.env.BASE_URL}#${id}`)
      // let the mobile menu release its scroll lock before moving
      if (after) setTimeout(() => scrollToId(id), 80)
      else scrollToId(id)
    } else if (to.startsWith('/#')) {
      e.preventDefault()
      navigate(to)
    }
  }
}

export default function Header() {
  const { qty, openModal } = useCart()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const hashNav = useHashNav()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    stopScroll(open)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  return (
    <>
      <div className="topbar" role="note">
        <div className="topbar__track">
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1}>
              {[...TOPBAR, ...TOPBAR].map((t, i) => <li key={i}>{t}</li>)}
            </ul>
          ))}
        </div>
      </div>

      <header className={`hdr ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="hdr__inner wrap">
          <Link to="/" className="hdr__logo" aria-label="Dacks On Dacks Off — home">
            <Logo />
          </Link>

          <nav className="hdr__nav" aria-label="Main">
            <ul>
              {NAV.map((n) =>
                n.to.startsWith('/#') ? (
                  <li key={n.to}><Link to={n.to} onClick={hashNav(n.to)}>{n.label}</Link></li>
                ) : (
                  <li key={n.to}><NavLink to={n.to}>{n.label}</NavLink></li>
                ),
              )}
            </ul>
          </nav>

          <div className="hdr__actions">
            <Link to="/cart" className="hdr__cart" aria-label={`Cart, ${qty} item${qty === 1 ? '' : 's'}`}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M3 4h2.2l2.2 11h10.4l2-8H6.6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="9" cy="19.5" r="1.6" fill="currentColor" />
                <circle cx="17" cy="19.5" r="1.6" fill="currentColor" />
              </svg>
              <AnimatePresence>
                {qty > 0 && (
                  <motion.span
                    key={qty}
                    className="hdr__count"
                    initial={{ scale: 0.3, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                  >
                    {qty}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
            <button className="btn btn--sm hdr__cta" onClick={openModal}>Get the Game</button>
            <button
              className={`hdr__burger ${open ? 'is-open' : ''}`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mmenu"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            transition={{ duration: 0.55, ease: [0.7, 0, 0.2, 1] }}
          >
            <nav aria-label="Mobile">
              <ul>
                {[{ label: 'Home', to: '/' }, ...NAV, { label: 'Shop', to: '/shop' }, { label: 'Enquiry', to: '/enquiry' }].map((n, i) => (
                  <motion.li
                    key={n.to}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.18 + i * 0.05, type: 'spring', stiffness: 260, damping: 24 }}
                  >
                    <Link to={n.to} onClick={hashNav(n.to, () => setOpen(false))}>{n.label}</Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <button className="btn" onClick={() => { setOpen(false); openModal() }}>Get the Game</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
