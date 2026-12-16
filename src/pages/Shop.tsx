import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import GameBox from '../components/GameBox'
import { PRODUCT, money } from '../data/site'
import { useCart } from '../context/CartContext'
import usePageMeta from '../usePageMeta'
import './Pages.css'

export default function Shop() {
  usePageMeta('Shop – Dacks On Dacks Off', 'Buy Dacks On Dacks Off, the Aussie slang board game. Free delivery Australia wide.')
  const { add, showToast } = useCart()
  const [sort, setSort] = useState('menu_order')
  return (
    <>
      <PageHead title="Shop" crumbs={[{ label: 'Shop' }]} />
      <div className="page-body">
        <div className="wrap">
          <div className="shop__bar">
            <p>Showing the single result</p>
            <div className="field shop__sort">
              <label htmlFor="sort" className="sr-only">Sort products</label>
              <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="menu_order">Default sorting</option>
                <option value="popularity">Sort by popularity</option>
                <option value="rating">Sort by average rating</option>
                <option value="date">Sort by latest</option>
                <option value="price">Sort by price: low to high</option>
                <option value="price-desc">Sort by price: high to low</option>
              </select>
            </div>
          </div>
          <ul className="shop__grid">
            <li className="pcard">
              <Link to="/product/dacks-on" className="pcard__img" aria-label={PRODUCT.name}>
                <GameBox size="sm" />
              </Link>
              <div className="pcard__body">
                <h2><Link to="/product/dacks-on">{PRODUCT.name}</Link></h2>
                <p className="pcard__price">{money(PRODUCT.price)}</p>
                <button className="btn btn--sm" onClick={() => { add(1); showToast(`${PRODUCT.name} added to your cart`) }}>Add to cart</button>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
