import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { PRODUCT } from '../data/site'

type Ctx = {
  qty: number
  total: number
  add: (n?: number) => void
  setQty: (n: number) => void
  clear: () => void
  modalOpen: boolean
  openModal: () => void
  closeModal: () => void
  toast: string | null
  showToast: (msg: string) => void
}

const CartCtx = createContext<Ctx | null>(null)
const KEY = 'dacks-cart-qty'
const MAX = 20

const clamp = (n: number) => Math.max(0, Math.min(MAX, Math.floor(Number.isFinite(n) ? n : 0)))

export function CartProvider({ children }: { children: ReactNode }) {
  const [qty, setQtyState] = useState<number>(() => {
    try { return clamp(Number(localStorage.getItem(KEY) ?? 0)) } catch { return 0 }
  })
  const [modalOpen, setModalOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    try { localStorage.setItem(KEY, String(qty)) } catch { /* storage unavailable */ }
  }, [qty])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(t)
  }, [toast])

  const add = useCallback((n = 1) => setQtyState((q) => clamp(q + n)), [])
  const setQty = useCallback((n: number) => setQtyState(clamp(n)), [])
  const clear = useCallback(() => setQtyState(0), [])
  const openModal = useCallback(() => setModalOpen(true), [])
  const closeModal = useCallback(() => setModalOpen(false), [])
  const showToast = useCallback((m: string) => setToast(m), [])

  const value = useMemo(
    () => ({ qty, total: qty * PRODUCT.price, add, setQty, clear, modalOpen, openModal, closeModal, toast, showToast }),
    [qty, add, setQty, clear, modalOpen, openModal, closeModal, toast, showToast],
  )
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const c = useContext(CartCtx)
  if (!c) throw new Error('useCart must be used inside CartProvider')
  return c
}

export const CART_MAX = MAX
