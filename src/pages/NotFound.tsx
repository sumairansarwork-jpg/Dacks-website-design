import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import CardArt from '../art/CardArt'
import usePageMeta from '../usePageMeta'
import './Pages.css'

export default function NotFound() {
  usePageMeta('Page not found – Dacks On Dacks Off')
  return (
    <section className="nf">
      <div className="wrap nf__inner">
        <motion.div
          className="nf__card"
          initial={{ rotate: -40, y: -200, opacity: 0 }}
          animate={{ rotate: -8, y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 160, damping: 12 }}
        >
          <CardArt name="dunny" />
        </motion.div>
        <div>
          <p className="hand">Up the creek without a paddle</p>
          <h1>This page has gone walkabout</h1>
          <p>The link may be old or mistyped. Head back home, or have a look through the blog.</p>
          <div className="nf__ctas">
            <Link className="btn" to="/">Back to home</Link>
            <Link className="btn btn--ghost" to="/blog">Read the blog</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
