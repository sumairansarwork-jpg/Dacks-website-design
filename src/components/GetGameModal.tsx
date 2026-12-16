import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { PRODUCT, money } from '../data/site'
import GameBox from './GameBox'
import QtyInput from './QtyInput'
import { stopScroll } from './SmoothScroll'
import './GetGameModal.css'

export default function GetGameModal() {
  const { modalOpen, closeModal, add, showToast } = useCart()
  const [qty, setQty] = useState(1)
  const dialog = useRef<HTMLDivElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!modalOpen) return
    lastFocus.current = document.activeElement as HTMLElement
    setQty(1)
    stopScroll(true)
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => dialog.current?.querySelector<HTMLElement>('button')?.focus(), 50)
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
      if (e.key === 'Tab' && dialog.current) {
        const f = dialog.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input')
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', key)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', key)
      stopScroll(false)
      document.body.style.overflow = ''
      lastFocus.current?.focus?.()
    }
  }, [modalOpen, closeModal])

  const addToCart = () => {
    add(qty)
    closeModal()
    showToast(`${qty} × ${PRODUCT.name} added to your cart`)
  }

  return (
    <AnimatePresence>
      {modalOpen && (
        <motion.div
          className="gmodal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && closeModal()}
        >
          <motion.div
            ref={dialog}
            className="gmodal__card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gmodal-title"
            initial={{ y: 80, rotate: -3, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: 60, rotate: 2, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
          >
            <button className="gmodal__close" onClick={closeModal} aria-label="Close">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
            </button>
            <div className="gmodal__art"><GameBox size="sm" /></div>
            <div className="gmodal__info">
              <h2 id="gmodal-title">{PRODUCT.name}</h2>
              <p className="gmodal__price">{money(PRODUCT.price)}</p>
              <p className="gmodal__afterpay">or 4 payments of {money(PRODUCT.afterpay)} with Afterpay</p>
              <p className="gmodal__deliver">“{PRODUCT.delivery}”</p>
              <div className="gmodal__row">
                <QtyInput value={qty} onChange={setQty} label={`${PRODUCT.name} quantity`} />
                <button className="btn" onClick={addToCart}>Add to Cart</button>
              </div>
              <Link to="/product/dacks-on" className="gmodal__more" onClick={closeModal}>See full product details</Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Toast() {
  const { toast } = useCart()
  return (
    <div className="toast-zone" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            initial={{ y: 60, opacity: 0, rotate: 3 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
          >
            <span>{toast}</span>
            <Link to="/cart">View cart</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
