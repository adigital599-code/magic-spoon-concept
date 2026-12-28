import { useCallback, useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import Lenis from 'lenis'
import Home from './Home.jsx'
import { Cart, Contact, CustomBox, Detail, Flavors, NotFound, Packs, Story } from './pages.jsx'
import { intro as introState } from './ui.jsx'
import { ConceptTag, Footer, Header, Search, Toast } from './Layout.jsx'
import { findPack, findProduct, fullName } from './data.js'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const TITLES = { '/flavors': 'Flavors', '/packs': 'Packs', '/custom-box': 'Custom Box', '/cart': 'Cart', '/our-story': 'Our story', '/contact': 'Contact' }

function Loader() {
  const [on, set] = useState(true)
  useEffect(() => { const t = setTimeout(() => { introState.pending = false; set(false) }, 1600); return () => clearTimeout(t) }, [])
  return on ? <div className="loader" aria-hidden="true"><span>Magic<br />Spoon</span></div> : null
}
export default function App() {
  const loc = useLocation(), type = useNavigationType()
  const [search, setSearch] = useState(false)
  const lenis = useRef(null)
  const [intro] = useState(() => (introState.pending = loc.pathname === '/' && !calm()))
  const close = useCallback(() => setSearch(false), [])
  useEffect(() => {
    if (calm()) return
    const l = lenis.current = new Lenis({ lerp: 0.11 })
    let raf = requestAnimationFrame(function f(t) { l.raf(t); raf = requestAnimationFrame(f) })
    return () => { cancelAnimationFrame(raf); l.destroy(); lenis.current = null }
  }, [])
  useEffect(() => { search ? lenis.current?.stop() : lenis.current?.start() }, [search])
  useEffect(() => {
    const slug = loc.pathname.split('/')[2], p = slug && (findProduct(slug) ?? findPack(slug))
    const t = p ? fullName(p) : TITLES[loc.pathname]
    document.title = `${t ? t + ' | ' : ''}Magic Spoon | Concept redesign`
    if (loc.hash) {
      const id = setTimeout(() => { const el = document.getElementById(loc.hash.slice(1)); if (el) lenis.current ? lenis.current.scrollTo(el) : el.scrollIntoView() }, 80)
      return () => clearTimeout(id)
    }
    // filter tabs navigate with REPLACE and keep their scroll position
    if (type === 'PUSH') { window.scrollTo(0, 0); lenis.current?.scrollTo(0, { immediate: true, force: true }) }
  }, [loc.pathname, loc.hash, loc.key, type])
  return (
    <>
      {intro && <Loader />}
      <a className="skip" href="#main">Skip to content</a>
      <Header intro={intro} onSearch={() => setSearch(true)} />
      <main id="main" key={loc.pathname} className="fade">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/flavors" element={<Flavors />} />
          <Route path="/flavors/:slug" element={<Detail kind="product" />} />
          <Route path="/packs" element={<Packs />} />
          <Route path="/packs/:slug" element={<Detail kind="pack" />} />
          <Route path="/custom-box" element={<CustomBox />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/our-story" element={<Story />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Toast />
      <ConceptTag />
      {search && <Search onClose={close} />}
    </>
  )
}
