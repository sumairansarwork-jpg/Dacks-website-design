import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import PageHead from '../components/PageHead'
import GameBox from '../components/GameBox'
import QtyInput from '../components/QtyInput'
import { PRODUCT, money } from '../data/site'
import { useCart } from '../context/CartContext'
import usePageMeta from '../usePageMeta'
import './Pages.css'

export default function Cart() {
  usePageMeta('Cart – Dacks On Dacks Off')
  const { qty, total, setQty, clear, add, showToast } = useCart()
  return (
    <>
      <PageHead title="Cart" crumbs={[{ label: 'Cart' }]} />
      <div className="page-body">
        <div className="wrap">
          <AnimatePresence mode="wait">
            {qty === 0 ? (
              <motion.div key="empty" className="cart-empty" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <h2>Your cart is currently empty!</h2>
                <p>Add the game below, or have a look around the shop.</p>
                <h3 className="cart-empty__new">New in store</h3>
                <div className="pcard pcard--row">
                  <Link to="/product/dacks-on" className="pcard__img" aria-label={PRODUCT.name}><GameBox size="sm" interactive={false} /></Link>
                  <div className="pcard__body">
                    <h4><Link to="/product/dacks-on">{PRODUCT.name}</Link></h4>
                    <p className="pcard__price">{money(PRODUCT.price)}</p>
                    <button className="btn btn--sm" onClick={() => { add(1); showToast(`${PRODUCT.name} added to your cart`) }}>Add to cart</button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div key="full" className="cart" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <div className="cart__line">
                  <div className="cart__thumb"><GameBox size="sm" interactive={false} /></div>
                  <div className="cart__desc">
                    <h2><Link to="/product/dacks-on">{PRODUCT.name}</Link></h2>
                    <p>{money(PRODUCT.price)} each</p>
                    <p className="cart__deliver">{PRODUCT.delivery}</p>
                  </div>
                  <QtyInput value={qty} onChange={setQty} label={`${PRODUCT.name} quantity`} />
                  <p className="cart__sub">{money(total)}</p>
                  <button className="cart__remove" onClick={clear} aria-label={`Remove ${PRODUCT.name} from cart`}>Remove</button>
                </div>

                <aside className="cart__totals" aria-labelledby="totals-h">
                  <h2 id="totals-h">Cart totals</h2>
                  <dl>
                    <div><dt>Subtotal</dt><dd>{money(total)}</dd></div>
                    <div><dt>Shipping</dt><dd>Free (Australia-wide)</dd></div>
                    <div className="cart__grand"><dt>Total</dt><dd>{money(total)}</dd></div>
                  </dl>
                  <p className="cart__afterpay">or 4 interest-free payments of {money(total / 4)} with Afterpay</p>
                  <button
                    className="btn cart__checkout"
                    onClick={() => showToast('Secure Stripe checkout is being connected. Call 0415239234 or email info@dacks-on.com to order today.')}
                  >
                    Proceed to checkout
                  </button>
                  <p className="cart__secure">Secure checkout, powered by Stripe</p>
                </aside>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  )
}
