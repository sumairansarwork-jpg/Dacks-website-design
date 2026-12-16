import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import PageHead from '../components/PageHead'
import CardArt from '../art/CardArt'
import { POSTS, fmtDate, postArt, readMins } from '../data/posts'
import usePageMeta from '../usePageMeta'
import './Pages.css'

export default function Blog() {
  usePageMeta('Blog – Aussie slang, games & culture | Dacks On Dacks Off', 'Guides to Aussie slang, Australian board games and family game nights from the makers of Dacks On Dacks Off.')
  const [q, setQ] = useState('')
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return POSTS.map((p, i) => ({ ...p, i })).filter((p) => !s || p.title.toLowerCase().includes(s) || p.description.toLowerCase().includes(s))
  }, [q])
  const [feat, ...rest] = list

  return (
    <>
      <PageHead title="The Slang Shed" intro="Yarns about Aussie slang, Australian board games and family game nights." crumbs={[{ label: 'Blog' }]}>
        <div className="field blog__search">
          <label htmlFor="blog-q" className="sr-only">Search articles</label>
          <input id="blog-q" type="search" placeholder="Search articles, e.g. slang words" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </PageHead>
      <div className="page-body">
        <div className="wrap">
          <p className="blog__count" aria-live="polite">{list.length} article{list.length === 1 ? '' : 's'}{q && ` matching “${q}”`}</p>
          {list.length === 0 && (
            <div className="blog__empty">
              <p>No articles match that search. Try a broader word like “slang” or “Melbourne”.</p>
              <button className="btn btn--sm" onClick={() => setQ('')}>Clear search</button>
            </div>
          )}
          {feat && (
            <Link to={`/blog/${feat.slug}`} className={`blog__feat tone--${postArt(feat.i).tone}`}>
              <div className="blog__featart"><CardArt name={postArt(feat.i).art} /></div>
              <div>
                <p className="blog__meta">{fmtDate(feat.date)} <span aria-hidden="true">/</span> {readMins(feat.words)} min read</p>
                <h2>{feat.title}</h2>
                <p>{feat.description}</p>
                <span className="blog__read">Read the article</span>
              </div>
            </Link>
          )}
          <ul className="blog__list">
            <AnimatePresence initial={false}>
              {rest.map((p) => {
                const a = postArt(p.i)
                return (
                  <motion.li key={p.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <Link to={`/blog/${p.slug}`} className="blog__row">
                      <span className={`blog__thumb tone--${a.tone}`}><CardArt name={a.art} /></span>
                      <span className="blog__rowtext">
                        <span className="blog__meta">{fmtDate(p.date)} <span aria-hidden="true">/</span> {readMins(p.words)} min read</span>
                        <span className="blog__title">{p.title}</span>
                      </span>
                    </Link>
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </>
  )
}
