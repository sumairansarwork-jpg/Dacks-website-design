import { useState } from 'react'
import PageHead from '../components/PageHead'
import GameBox from '../components/GameBox'
import QtyInput from '../components/QtyInput'
import Accordion from '../components/Accordion'
import { FAQ_PAGE, HERO, PRODUCT, money } from '../data/site'
import { useCart } from '../context/CartContext'
import usePageMeta from '../usePageMeta'
import './Pages.css'

export default function Product() {
  usePageMeta(`${PRODUCT.name} – Aussie Slang Board Game`, HERO.body)
  const { add, showToast } = useCart()
  const [qty, setQty] = useState(1)
  return (
    <>
      <PageHead title={PRODUCT.name} crumbs={[{ label: 'Shop', to: '/shop' }, { label: PRODUCT.name }]} />
      <div className="page-body">
        <div className="wrap prod">
          <div className="prod__stage">
            <GameBox size="md" />
            <p className="hand prod__note">Give it a spin, mate</p>
          </div>
          <div className="prod__info">
            <p className="prod__price">{money(PRODUCT.price)}</p>
            <p className="prod__afterpay">or 4 payments of {money(PRODUCT.afterpay)} with Afterpay</p>
            <p className="prod__deliver">“{PRODUCT.delivery}”</p>
            <p>{HERO.body}</p>
            <div className="prod__buy">
              <QtyInput value={qty} onChange={setQty} label={`${PRODUCT.name} quantity`} />
              <button className="btn" onClick={() => { add(qty); showToast(`${qty} × ${PRODUCT.name} added to your cart`) }}>Add to cart</button>
            </div>
            <ul className="prod__trust">
              {HERO.trust.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <p className="prod__cat">Category: Board games</p>
            <h2 className="prod__h">Good to know</h2>
            <Accordion items={FAQ_PAGE.slice(4)} defaultOpen={null} />
          </div>
        </div>
      </div>
    </>
  )
}
