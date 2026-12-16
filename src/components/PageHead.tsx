import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'

export default function PageHead({ title, intro, crumbs = [], children }: { title: string; intro?: string; crumbs?: { label: string; to?: string }[]; children?: ReactNode }) {
  const reduce = useReducedMotion()
  return (
    <header className="page-head">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>
              <span aria-hidden="true">/ </span>
              {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        <h1 style={{ overflow: 'hidden', paddingBottom: '.06em' }}>
          <motion.span
            style={{ display: 'inline-block' }}
            initial={reduce ? false : { y: '105%', rotate: 4 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          >
            {title}
          </motion.span>
        </h1>
        {intro && <p>{intro}</p>}
        {children}
      </div>
    </header>
  )
}
