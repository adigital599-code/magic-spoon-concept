import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FOOT } from './data.js'

const NAV = [['/personal', 'Personal'], ['/business', 'Business'], ['/security', 'Security'], ['/get-the-app', 'Get the app']]
export function Nav({ logo }) {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => { setOpen(false) }, [loc.pathname])
  useEffect(() => {
    document.documentElement.classList.toggle('lock', open)
    const f = e => e.key === 'Escape' && setOpen(false)
    if (open) window.addEventListener('keydown', f)
    return () => { document.documentElement.classList.remove('lock'); window.removeEventListener('keydown', f) }
  }, [open])
  return (
    <div className={`nav ${logo ? 'with-logo' : ''} ${open ? 'open' : ''}`}>
      <Link to="/" className="nav-logo" aria-label="nuvo home">nuvo®</Link>
      <nav aria-label="Main">{NAV.map(([to, l], i) => <NavLink key={to} to={to} className={i === 3 ? 'last' : ''}>{l}</NavLink>)}</nav>
      <button type="button" className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
    </div>
  )
}
// Slides in when scrolling back up, away from the top of the page
export function FloatNav() {
  const [on, set] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    let last = window.scrollY; const t0 = performance.now(); set(false)
    const f = () => {
      const y = window.scrollY, run = document.querySelector('.runway'), min = run ? run.offsetHeight : 500
      if (performance.now() - t0 > 500) { if (y < min) set(false); else if (y < last - 3) set(true); else if (y > last + 3) set(false) }
      last = y
    }
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [pathname])
  return <div className={`float-nav ${on ? 'on' : ''}`} inert={!on}><Nav logo /></div>
}
export function Footer() {
  return (
    <footer className="footer panel">
      <div className="foot-top">
        <p>Money, made lighter.</p>
        <div>{FOOT.map(([h, l]) => <section key={h}><h2>{h}</h2>{l.map(([t, to]) => <Link key={t} to={to}>{t}</Link>)}</section>)}</div>
      </div>
      <p className="legal">[Legal entity name] is [regulatory status and registration details]. Deposits held with [PARTNER BANK] are protected up to [AMOUNT]. Investments can go down as well as up.</p>
      <p className="legal note">nuvo is a concept brand and portfolio design. It is not a real bank and offers no financial services.</p>
      <div className="foot-legal"><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/cookies">Cookies</Link></div>
      <div className="foot-word" aria-hidden="true"><span>nuvo</span><sup>®</sup></div>
    </footer>
  )
}
export function ConceptTag() {
  const [on, set] = useState(() => { try { return !sessionStorage.getItem('nuvo-tag') } catch { return true } })
  return on && <div className="tag"><Link to="/about">Concept design, not a real bank</Link><button type="button" aria-label="Hide this note" onClick={() => { set(false); try { sessionStorage.setItem('nuvo-tag', '1') } catch { /* private mode */ } }}>×</button></div>
}
