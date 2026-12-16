import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import './Accordion.css'

export default function Accordion({ items, defaultOpen = 0 }: { items: { q: string; a: string }[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  const base = useId()
  return (
    <div className="acc">
      {items.map((it, i) => {
        const isOpen = open === i
        const id = `${base}-${i}`
        return (
          <div key={it.q} className={`acc__item ${isOpen ? 'is-open' : ''}`}>
            <h3 className="acc__h">
              <button
                className="acc__btn"
                aria-expanded={isOpen}
                aria-controls={`${id}-p`}
                id={`${id}-b`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{it.q}</span>
                <span className="acc__icon" aria-hidden="true" />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-p`}
                  role="region"
                  aria-labelledby={`${id}-b`}
                  className="acc__panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.3, 0.7, 0.2, 1] }}
                >
                  <p>{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
