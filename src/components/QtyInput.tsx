import { CART_MAX } from '../context/CartContext'
import './QtyInput.css'

export default function QtyInput({ value, onChange, min = 1, label = 'Quantity' }: { value: number; onChange: (n: number) => void; min?: number; label?: string }) {
  const set = (n: number) => onChange(Math.max(min, Math.min(CART_MAX, n)))
  return (
    <div className="qty" role="group" aria-label={label}>
      <button type="button" onClick={() => set(value - 1)} disabled={value <= min} aria-label="Decrease quantity">−</button>
      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={CART_MAX}
        value={value}
        aria-label={label}
        onChange={(e) => set(parseInt(e.target.value, 10) || min)}
      />
      <button type="button" onClick={() => set(value + 1)} disabled={value >= CART_MAX} aria-label="Increase quantity">+</button>
    </div>
  )
}
