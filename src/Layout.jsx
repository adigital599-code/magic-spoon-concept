import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from './cart.jsx'
import { Line, useInView } from './ui.jsx'
import { PACKS, PRODUCTS, catLabel, fullName, pathOf } from './data.js'

const NAV = [['/flavors', 'Flavors'], ['/packs', 'Packs'], ['/custom-box', 'Custom Box']]

export function Header({ onSearch, intro }) {
  const { count } = useCart()
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState('top')
  const loc = useLocation()
  const navAt = useRef(0)
  useEffect(() => { setOpen(false); navAt.current = performance.now() }, [loc.pathname, loc.key])
  useEffect(() => {
    let last = window.scrollY
    const f = () => {
      const y = window.scrollY
      if (y < 120) setMode('top')
      else if (y < last - 4 || performance.now() - navAt.current < 600) setMode('show') // stay visible after back or forward
      else if (y > last + 4) setMode('hide')
      last = y
    }
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`header ${mode} ${open ? 'open' : ''} ${intro ? 'intro' : ''}`}>
      <Link to="/" className="logo">Magic Spoon</Link>
      <nav id="menu" aria-label="Main">{NAV.map(([to, l]) => <NavLink key={to} to={to}>{l}</NavLink>)}</nav>
      <div className="tools">
        <Link to="/cart" aria-label={`Cart, ${count} items`} className="cart-ico">
          <svg viewBox="1268 44 34 32" fill="none" stroke="#2D2C2C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M1270 46H1274.96L1279.92 64.4229H1295.51L1299.05 52.3772H1277.79" /><g fill="#2D2C2C" stroke="none"><circle cx="1282.05" cy="71.5" r="1.7" /><circle cx="1294.09" cy="71.5" r="1.7" /></g></svg>
          {count > 0 && <b key={count}>{count}</b>}
        </Link>
        <button type="button" aria-label="Search" onClick={onSearch}><svg viewBox="1351 47 29 29" fill="none" stroke="#2D2C2C" strokeWidth="3" strokeLinecap="round"><circle cx="1362.92" cy="58.77" r="9.92" /><path d="M1370.01 65.8557 1377.8 73.65" /></svg></button>
        <button type="button" className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}><i /><i /><i /></button>
      </div>
    </header>
  )
}
export function Search({ onClose }) {
  const [q, setQ] = useState('')
  const input = useRef(), box = useRef()
  useEffect(() => {
    const back = document.activeElement
    input.current.focus()
    const f = e => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab') return
      const f = [...box.current.querySelectorAll('a,button,input')], first = f[0], last = f.at(-1)
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', f)
    document.documentElement.classList.add('lock')
    return () => { document.removeEventListener('keydown', f); document.documentElement.classList.remove('lock'); back?.focus?.() }
  }, [onClose])
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase()
    const all = [...PRODUCTS, ...PACKS]
    return t ? all.filter(p => `${p.name} ${p.note ?? ''} ${catLabel(p.cat)} ${p.kind ?? ''} ${(p.taste ?? []).join(' ')}`.toLowerCase().includes(t)) : all.filter(p => p.best)
  }, [q])
  return (
    <div className="search" role="dialog" aria-modal="true" aria-label="Search" ref={box} data-lenis-prevent>
      <div className="search-bar"><input ref={input} value={q} onChange={e => setQ(e.target.value)} placeholder="Search flavors" aria-label="Search flavors" /><button type="button" onClick={onClose}>Close</button></div>
      <p className="search-note" aria-live="polite">{q.trim() ? hits.length ? `${hits.length} found` : `Nothing matches “${q}”. Try cocoa, berry or granola.` : 'Bestsellers'}</p>
      <ul>{hits.map(p => <li key={p.slug}><Link to={pathOf(p)} onClick={onClose}><img src={`/img/${p.img}.webp`} alt="" /><span>{p.name}<small>{p.kind ? `${p.boxes} boxes` : catLabel(p.cat)}</small></span></Link></li>)}</ul>
    </div>
  )
}
export function Footer() {
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [ref, seen] = useInView('0px 0px -8% 0px')
  return (
    <footer className="footer">
      <div ref={ref} className={`foot-l ${seen ? 'in' : ''}`}>
        <h2><Line>STOCK THE</Line> <Line className="y">Cereals</Line></h2>
        <p>New flavours, launch drops and six-pack offers, first.</p>
        <form onSubmit={e => { e.preventDefault(); nav('/contact', { state: { email } }) }}>
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" aria-label="Email address" />
          <button>Contact Us</button>
        </form>
      </div>
      <div className="foot-r">
        <div><h3>Shop</h3><Link to="/flavors">All flavours</Link><Link to="/flavors?cat=bestsellers">Bestseller</Link></div>
        <div><h3>Brand</h3><Link to="/our-story">Our story</Link><Link to="/#flavours">Flavours</Link></div>
        <div><h3>Say hi</h3><Link to="/contact">hello@magic spoon.cereal</Link><Link to="/contact">+91 98765 00000</Link></div>
      </div>
      <p className="legal">Unofficial concept redesign made for a design portfolio. Not affiliated with or endorsed by Magic Spoon. Nothing is sold here.</p>
    </footer>
  )
}
export function Toast() {
  const { toast, closeToast } = useCart()
  return <div className={`toast ${toast ? 'on' : ''}`} role="status">{toast && <><span>{toast} added</span><Link to="/cart" onClick={closeToast}>View cart</Link></>}</div>
}
export function ConceptTag() {
  const [on, set] = useState(() => { try { return !sessionStorage.getItem('ms-tag') } catch { return true } })
  const [atFooter, setAtFooter] = useState(false)
  // the footer carries the same note, so step aside there
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting))
    io.observe(document.querySelector('.footer'))
    return () => io.disconnect()
  }, [])
  if (!on || atFooter) return null
  return <div className="tag"><Link to="/our-story#concept">Concept redesign, not the official store</Link><button type="button" aria-label="Hide this note" onClick={() => { set(false); try { sessionStorage.setItem('ms-tag', '1') } catch { /* private mode */ } }}>×</button></div>
}
