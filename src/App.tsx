import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import Header from './components/Header'
import Footer from './components/Footer'
import SmoothScroll from './components/SmoothScroll'
import GetGameModal, { Toast } from './components/GetGameModal'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Account from './pages/Account'
import Faqs from './pages/Faqs'
import Enquiry from './pages/Enquiry'
import NotFound from './pages/NotFound'

// The blog carries ~45k words of articles, so it loads only when visited.
const Blog = lazy(() => import('./pages/Blog'))
const BlogPost = lazy(() => import('./pages/BlogPost'))

// Old WordPress post URLs lived at the site root (/aussie-slang-game/). Keep them working.
function LegacySlug() {
  const { slug } = useParams()
  return <Navigate to={`/blog/${slug}`} replace />
}

export default function App() {
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SmoothScroll />
      <Header />
      <motion.main
        id="main"
        key={pathname}
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <Suspense fallback={<div className="route-loading" role="status">Loading…</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/dacks-on" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/my-account" element={<Account />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/enquiry" element={<Enquiry />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/shop-2" element={<Navigate to="/shop" replace />} />
          <Route path="/cart-2" element={<Navigate to="/cart" replace />} />
          <Route path="/my-account-2" element={<Navigate to="/my-account" replace />} />
          <Route path="/product/*" element={<Navigate to="/product/dacks-on" replace />} />
          <Route path="/:slug" element={<LegacySlug />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </motion.main>
      <Footer />
      <GetGameModal />
      <Toast />
    </>
  )
}
