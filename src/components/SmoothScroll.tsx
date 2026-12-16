import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'

let lenis: Lenis | null = null

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Scroll to an element id (or top), with header offset. Works with or without Lenis. */
export function scrollToId(id: string | null, immediate = false) {
  const el = id ? document.getElementById(id) : null
  if (id && !el) return false
  const offset = -96
  if (lenis) {
    // page height changes on route change; refresh Lenis' scroll limit first.
    // force: scroll even if Lenis is paused (e.g. while the mobile menu closes).
    lenis.resize()
    lenis.scrollTo(el ?? 0, { offset: el ? offset : 0, immediate, duration: 1.1, force: true })
  } else {
    const top = el ? el.getBoundingClientRect().top + window.scrollY + offset : 0
    window.scrollTo({ top, behavior: immediate || reduced() ? 'auto' : 'smooth' })
  }
  return true
}

export function stopScroll(stop: boolean) {
  if (!lenis) return
  if (stop) lenis.stop()
  else lenis.start()
}

export default function SmoothScroll() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (reduced()) return
    lenis = new Lenis({ lerp: 0.11, smoothWheel: true })
    let raf = 0
    const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); lenis = null }
  }, [])

  // route change: go to hash target if present, otherwise to the top
  useEffect(() => {
    const id = hash ? decodeURIComponent(hash.slice(1)) : null
    if (!id) { scrollToId(null, true); return }
    // target may render after the route transition — retry briefly
    let tries = 0
    const t = setInterval(() => {
      if (scrollToId(id) || ++tries > 20) clearInterval(t)
    }, 60)
    return () => clearInterval(t)
  }, [pathname, hash])

  return null
}
