import { useMemo, type MouseEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'motion/react'
import PageHead from '../components/PageHead'
import CardArt from '../art/CardArt'
import NotFound from './NotFound'
import { POSTS, fmtDate, postArt, readMins } from '../data/posts'
import { useCart } from '../context/CartContext'
import usePageMeta from '../usePageMeta'
import './Pages.css'

export default function BlogPost() {
  const { slug } = useParams()
  const idx = POSTS.findIndex((p) => p.slug === slug)
  const post = POSTS[idx]
  const navigate = useNavigate()
  const { openModal } = useCart()
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })
  usePageMeta(post ? `${post.title} | Dacks On Dacks Off` : 'Article not found', post?.description)

  // prefix in-site links with the deploy base so they work under a sub-path
  const html = useMemo(() => {
    if (!post) return ''
    const base = import.meta.env.BASE_URL.replace(/\/$/, '')
    return post.html.replace(/href="\/(?!\/)/g, `href="${base}/`)
  }, [post])

  if (!post) return <NotFound />

  // route in-article links through the router instead of a full reload
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const a = (e.target as HTMLElement).closest('a')
    if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey) return
    const href = a.getAttribute('href') ?? ''
    const base = import.meta.env.BASE_URL.replace(/\/$/, '')
    if (href.startsWith(base + '/')) {
      e.preventDefault()
      navigate(href.slice(base.length) || '/')
    }
  }

  const prev = POSTS[idx + 1]
  const next = POSTS[idx - 1]
  const a = postArt(idx)

  return (
    <>
      <motion.div className="readbar" style={{ scaleX: bar }} aria-hidden="true" />
      <PageHead title={post.title} crumbs={[{ label: 'Blog', to: '/blog' }, { label: 'Article' }]}>
        <p className="post__meta">{fmtDate(post.date)} <span aria-hidden="true">/</span> {readMins(post.words)} min read</p>
      </PageHead>
      <div className="page-body">
        <div className="wrap post">
          <article className="prose" onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
          <aside className="post__side">
            <div className={`post__card tone--${a.tone}`}>
              <CardArt name={a.art} />
            </div>
            <div className="post__cta">
              <h2>Put your slang to the test</h2>
              <p>Dacks On Dacks Off: the hilarious Aussie slang game that gets everyone talking.</p>
              <button className="btn" onClick={openModal}>Get the Game</button>
            </div>
          </aside>
        </div>
        <nav className="wrap post__nav" aria-label="More articles">
          {prev ? <Link to={`/blog/${prev.slug}`} className="post__navlink"><span>Older</span>{prev.title}</Link> : <span />}
          {next ? <Link to={`/blog/${next.slug}`} className="post__navlink post__navlink--next"><span>Newer</span>{next.title}</Link> : <span />}
        </nav>
      </div>
    </>
  )
}
