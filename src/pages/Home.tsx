import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useCart } from '../context/CartContext'
import {
  EXPECT, HERO, HOME_FAQ, INSIDE, LAST_CALL_BADGES, OBSESSED, PRODUCT, SEO_COPY, SLANG_TEASER, STRIP, VOICE_QUOTE, money,
} from '../data/site'
import GameBox from '../components/GameBox'
import Accordion from '../components/Accordion'
import CardArt, { Koala } from '../art/CardArt'
import { scrollToId } from '../components/SmoothScroll'
import usePageMeta from '../usePageMeta'
import './Home.css'

const spring = { type: 'spring' as const, stiffness: 220, damping: 20 }

function Hero() {
  const { openModal } = useCart()
  const reduce = useReducedMotion()
  const word = (delay: number) =>
    reduce ? {} : { initial: { y: '110%', rotate: 6 }, animate: { y: 0, rotate: 0 }, transition: { ...spring, delay } }
  const k = typeof window === 'undefined' ? 1 : window.innerWidth < 640 ? 0.6 : window.innerWidth < 1020 ? 0.85 : 1
  const dealt = [
    { name: 'pie' as const, x: -250, y: 120, r: -14, d: 0.95, cls: 'h-card--1' },
    { name: 'surfer' as const, x: 215, y: -165, r: 14, d: 1.05, cls: 'h-card--2' },
    { name: 'roo' as const, x: 210, y: 150, r: 20, d: 1.15, cls: 'h-card--3' },
  ]
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <motion.p
            className="hero__badges"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {HERO.badge.map((b) => <span key={b}>★ {b}</span>)}
          </motion.p>
          <h1 id="hero-title" className="hero__title" aria-label="Dacks On Dacks Off">
            <span className="hero__line" aria-hidden="true"><motion.span {...word(0.15)}>Dacks</motion.span></span>
            <span className="hero__line hero__line--on" aria-hidden="true">
              <motion.span
                className="hero__on"
                initial={reduce ? false : { scale: 2.4, rotate: -30, opacity: 0 }}
                animate={{ scale: 1, rotate: -7, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 14, delay: 0.42 }}
              >On</motion.span>
            </span>
            <span className="hero__line" aria-hidden="true"><motion.span {...word(0.3)}>Dacks Off</motion.span></span>
          </h1>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <h2 className="hero__tag">{HERO.tagline}</h2>
            <p className="hero__body measure">{HERO.body}</p>
            <div className="hero__price">
              <strong>{money(PRODUCT.price)}</strong>
              <span>or 4 payments of {money(PRODUCT.afterpay)} with Afterpay</span>
            </div>
            <div className="hero__ctas">
              <button className="btn" onClick={openModal}>Get Your Game Now</button>
              <a className="btn btn--ghost" href="#how-to-play" onClick={(e) => { e.preventDefault(); scrollToId('how-to-play') }}>
                <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5 3l12 7-12 7z" fill="currentColor" /></svg>
                Watch It In Action
              </a>
            </div>
            <ul className="hero__trust">
              {['Free Shipping', 'Stripe Secure', 'Aussie Made'].map((t) => <li key={t}>{t}</li>)}
            </ul>
          </motion.div>
        </div>

        <div className="hero__stage">
          <motion.div
            className="hero__box"
            initial={reduce ? false : { y: 120, rotate: 8, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.35 }}
          >
            <GameBox />
          </motion.div>
          {dealt.map((c) => (
            <motion.div
              key={c.name}
              className={`h-card ${c.cls}`}
              initial={reduce ? false : { x: 0, y: 0, rotate: 0, scale: 0.4, opacity: 0 }}
              animate={{ x: c.x * k, y: c.y * k, rotate: c.r, scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 160, damping: 17, delay: c.d }}
              whileHover={reduce ? undefined : { rotate: c.r * 0.3, scale: 1.08 }}
            >
              <CardArt name={c.name} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Tape() {
  const items = [...STRIP, ...STRIP]
  return (
    <div className="tape" aria-label="Secure checkout powered by Stripe, free Australian shipping, Afterpay available, Australian owned">
      <div className="tape__track" aria-hidden="true">
        {[0, 1].map((k) => (
          <ul key={k}>{items.map((t, i) => <li key={i}>{t}</li>)}</ul>
        ))}
      </div>
    </div>
  )
}

function Gday() {
  return (
    <section className="gday">
      <div className="wrap gday__inner">
        <motion.p
          className="gday__hello"
          initial={{ rotate: -12, scale: 0.6, opacity: 0 }}
          whileInView={{ rotate: -4, scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ type: 'spring', stiffness: 260, damping: 14 }}
        >
          G'day legend!
        </motion.p>
        <div className="gday__koala">
          <Koala />
          <span className="sticker gday__stick">Saves Koalas Too</span>
        </div>
      </div>
    </section>
  )
}

function FlipCard({ term, meaning, i }: { term: string; meaning: string; i: number }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <li className={`flip flip--${i}`}>
      <button className={`flip__btn ${flipped ? 'is-flipped' : ''}`} onClick={() => setFlipped((f) => !f)} aria-pressed={flipped}>
        <span className="flip__inner">
          <span className="flip__face flip__front">
            <span className="flip__term">{term}</span>
            <span className="flip__hint">Tap to check your answer</span>
          </span>
          <span className="flip__face flip__back" aria-hidden={!flipped}>
            <span className="flip__eq">{term} =</span>
            <span className="flip__meaning">{meaning}</span>
          </span>
        </span>
      </button>
    </li>
  )
}

function HowToPlay() {
  return (
    <section id="how-to-play" className="htp" aria-labelledby="htp-title">
      <div className="wrap">
        <div className="htp__head">
          <h2 id="htp-title">Reckon you'd survive? <span>Crack these first…</span></h2>
        </div>
        <ul className="htp__cards">
          {SLANG_TEASER.map((s, i) => <FlipCard key={s.term} {...s} i={i} />)}
        </ul>
        <div className="htp__foot">
          <a className="btn btn--pink" href="#whats-inside" onClick={(e) => { e.preventDefault(); scrollToId('whats-inside') }}>See the chaos</a>
        </div>
      </div>
    </section>
  )
}

function Voice() {
  return (
    <section className="voice" aria-labelledby="voice-title">
      <div className="wrap voice__grid">
        <h2 id="voice-title">Reckon you know Aussie slang?</h2>
        <motion.figure
          className="voice__bubble"
          initial={{ scale: 0.85, rotate: 3, opacity: 0 }}
          whileInView={{ scale: 1, rotate: -1.5, opacity: 1 }}
          viewport={{ once: true, margin: '-20%' }}
          transition={{ type: 'spring', stiffness: 200, damping: 16 }}
        >
          <figcaption>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="8" y="2" width="8" height="13" rx="4" fill="currentColor" /><path d="M5 11a7 7 0 0 0 14 0M12 18v4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            Voice-over coming soon
          </figcaption>
          <blockquote>“{VOICE_QUOTE}”</blockquote>
        </motion.figure>
      </div>
    </section>
  )
}

function Expect() {
  return (
    <section className="expect" aria-labelledby="expect-title">
      <div className="wrap">
        <h2 id="expect-title" className="expect__title">Expect this at your table</h2>
        <ul className="expect__list">
          {EXPECT.map((e, i) => (
            <motion.li
              key={e.title}
              className={`bubble bubble--${i}`}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ ...spring, delay: i * 0.12 }}
            >
              <h3>{e.title}</h3>
              <p>{e.body}</p>
              {e.note && <p className="hand bubble__note">{e.note}</p>}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Inside() {
  const reduce = useReducedMotion()
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const [dist, setDist] = useState(0)
  const [pinned, setPinned] = useState(false)

  useLayoutEffect(() => {
    const measure = () => {
      const can = !reduce && window.innerWidth > 860 && window.innerHeight > 560
      setPinned(can)
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 64))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [reduce])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])
  const sx = useSpring(x, { stiffness: 140, damping: 26, mass: 0.4 })
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section
      id="whats-inside"
      ref={section}
      className={`inside ${pinned ? 'is-pinned' : ''}`}
      style={pinned ? { height: `calc(100vh + ${dist}px)` } : undefined}
      aria-labelledby="inside-title"
    >
      <div className="inside__sticky">
        <div className="wrap inside__head">
          <p className="hand inside__kicker">What's inside the chaos</p>
          <h2 id="inside-title">Nine ways to lose your dignity</h2>
          <p className="measure">Every card is a new excuse to argue, laugh, or call your mate a drongo. Here’s what you’re walking into.</p>
        </div>
        <motion.ul ref={track} className="inside__track" style={pinned ? { x: sx } : undefined}>
          {INSIDE.map((c, i) => (
            <li key={c.key} className={`gcard gcard--${c.tone}`} style={{ ['--tilt' as string]: `${(i % 3 - 1) * 2.2}deg` }}>
              <div className="gcard__art"><CardArt name={c.key} /></div>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </li>
          ))}
        </motion.ul>
        {pinned && (
          <div className="wrap inside__progress" aria-hidden="true"><motion.span style={{ width: bar }} /></div>
        )}
      </div>
    </section>
  )
}

function Obsessed() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 22 })
  return (
    <section className="obsessed" aria-labelledby="obs-title">
      <div className="wrap obsessed__grid">
        <div className="obsessed__head">
          <p className="hand">Why everyone's obsessed</p>
          <h2 id="obs-title">It's not a board game. It's a night in.</h2>
          <div className="obsessed__card"><CardArt name="lifesaver" /></div>
        </div>
        <div className="obsessed__board" ref={ref}>
          <svg className="obsessed__path" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
            <path d="M50 0 C 95 100, 5 150, 50 250 S 95 400, 50 500 S 5 650, 50 750 S 95 900, 50 1000" fill="none" stroke="rgba(23,32,58,.15)" strokeWidth="6" strokeDasharray="2 14" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <motion.path d="M50 0 C 95 100, 5 150, 50 250 S 95 400, 50 500 S 5 650, 50 750 S 95 900, 50 1000" fill="none" stroke="var(--gum)" strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ pathLength: draw }} />
          </svg>
          <ol className="obsessed__tiles">
            {OBSESSED.map((o, i) => (
              <motion.li
                key={o.title}
                className={`tile tile--${i}`}
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: '-25%' }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              >
                <span className="tile__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{o.title}</h3>
                  <p>{o.body}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Ready() {
  const { openModal } = useCart()
  return (
    <section className="ready" aria-labelledby="ready-title">
      <div className="wrap ready__grid">
        <div>
          <p className="hand">Ready to play?</p>
          <h2 id="ready-title">Grab a frothie. Round up the crew. Let the chaos begin.</h2>
          <p>Free shipping. Pay in 4 with Afterpay. Saves koalas while you laugh.</p>
          <button className="btn btn--green" onClick={openModal}>Get The Game</button>
        </div>
        <div className="ready__box"><GameBox size="md" /></div>
      </div>
    </section>
  )
}

function Koalas() {
  return (
    <section id="koalas" className="koalas" aria-labelledby="koala-title">
      <div className="wrap koalas__grid">
        <motion.div
          className="koalas__art"
          initial={{ rotate: -8, y: 30, opacity: 0 }}
          whileInView={{ rotate: 0, y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ type: 'spring', stiffness: 140, damping: 14 }}
        >
          <Koala />
        </motion.div>
        <div>
          <h2 id="koala-title">A portion of every sale</h2>
          <p className="koalas__sub">Supporting the Koala Clancy Foundation</p>
          <blockquote>“Some proceeds from this game support this foundation.”</blockquote>
          <a className="btn" href="http://www.koalaclancyfoundation.org.au" target="_blank" rel="noopener noreferrer">
            www.koalaclancyfoundation.org.au
          </a>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" className="hfaq" aria-labelledby="faq-title">
      <div className="wrap hfaq__grid">
        <div className="hfaq__head">
          <p className="hand">Questions, mate?</p>
          <h2 id="faq-title">Sorted before you ask</h2>
        </div>
        <Accordion items={HOME_FAQ} />
      </div>
    </section>
  )
}

function LastCall() {
  const { openModal } = useCart()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const a = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])
  const b = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])
  return (
    <section ref={ref} className="last" aria-labelledby="last-title">
      <p className="hand last__kicker">Last call</p>
      <h2 id="last-title" className="last__title">
        <motion.span style={{ x: a }}>Stop reading.</motion.span>
        <motion.span style={{ x: b }}>Start laughing.</motion.span>
      </h2>
      <div className="wrap last__body">
        <p>Get Dacks On Dacks Off delivered free. Pay in 4 with Afterpay. Help out a koala while you’re at it.</p>
        <button className="btn" onClick={openModal}>Get Your Game — {money(PRODUCT.price).replace('.00', '')}</button>
        <ul className="last__badges">
          {LAST_CALL_BADGES.map((b) => <li key={b}>{b}</li>)}
        </ul>
      </div>
    </section>
  )
}

function About() {
  const [open, setOpen] = useState(false)
  return (
    <section className="about" aria-labelledby="about-title">
      <div className="wrap">
        <h2 id="about-title">Aussie slang, one card at a time</h2>
        <div className={`about__cols ${open ? 'is-open' : ''}`} id="about-copy">
          {SEO_COPY.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <button className="btn btn--ghost btn--sm" aria-expanded={open} aria-controls="about-copy" onClick={() => setOpen((o) => !o)}>
          {open ? 'Show less' : 'Read more'}
        </button>
      </div>
    </section>
  )
}

export default function Home() {
  usePageMeta('Dacks On Dacks Off – Hilarious Aussie Slang Board Game', 'Dacks On Dacks Off is the hilarious Aussie slang board game for BBQs, family game nights and tourists. Free shipping Australia-wide, Afterpay available.')
  return (
    <>
      <Hero />
      <Tape />
      <Gday />
      <HowToPlay />
      <Voice />
      <Expect />
      <Inside />
      <Obsessed />
      <Ready />
      <Koalas />
      <Faq />
      <LastCall />
      <About />
    </>
  )
}
