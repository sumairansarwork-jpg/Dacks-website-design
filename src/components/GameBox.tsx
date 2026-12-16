import { useRef, type PointerEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react'
import Logo from './Logo'
import { Koala } from '../art/CardArt'
import './GameBox.css'

/** A CSS-3D render of the game box (26 x 26 x 5 cm) that tilts toward the pointer. */
export default function GameBox({ size = 'lg', interactive = true }: { size?: 'lg' | 'md' | 'sm'; interactive?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 14 })
  const sy = useSpring(my, { stiffness: 120, damping: 14 })
  const rotY = useTransform(sx, [-1, 1], [-38, -8])
  const rotX = useTransform(sy, [-1, 1], [16, -4])
  const glare = useTransform(sx, [-1, 1], ['0%', '100%'])

  const move = (e: PointerEvent) => {
    if (!interactive || reduce || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
    my.set(((e.clientY - r.top) / r.height) * 2 - 1)
  }
  const leave = () => { mx.set(0); my.set(0) }

  return (
    <div ref={ref} className={`gbox gbox--${size}`} onPointerMove={move} onPointerLeave={leave}>
      <motion.div className="gbox__cube" style={{ rotateY: rotY, rotateX: rotX }}>
        <div className="gbox__face gbox__front">
          <div className="gbox__stripes" aria-hidden="true" />
          <Logo stacked className="gbox__logo" />
          <p className="gbox__sub">The Aussie slang board game</p>
          <Koala className="gbox__koala" />
          <span className="gbox__age">12+</span>
          <motion.span className="gbox__glare" style={{ left: glare }} aria-hidden="true" />
        </div>
        <div className="gbox__face gbox__right"><span>Dacks On Dacks Off</span></div>
        <div className="gbox__face gbox__left" />
        <div className="gbox__face gbox__top" />
        <div className="gbox__face gbox__bottom" />
        <div className="gbox__face gbox__back" />
      </motion.div>
      <div className="gbox__shadow" aria-hidden="true" />
    </div>
  )
}
