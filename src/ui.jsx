import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import qrcode from 'qrcode-generator'
import { Screen } from './Screens.jsx'
import { SITE } from './data.js'

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export const cl = x => Math.max(0, Math.min(1, x))
export const N_PATH = 'M56 50 C 56 90, 56 120, 56 150 C 62 90, 90 70, 112 74 C 140 80, 144 110, 144 150'
export const RIBBON = 'M-60 700 C 160 640, 300 380, 520 320 C 720 266, 1010 300, 1060 450 C 1110 610, 900 740, 720 724 C 560 710, 470 590, 560 500 C 700 360, 1100 190, 1500 150'

export function useInView(margin = '0px 0px -12% 0px') {
  const ref = useRef(null), [seen, set] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { set(true); io.disconnect() } }, { rootMargin: margin })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [margin])
  return [ref, seen]
}
// Sections come out of a blur, like the fog between sections in the design
export function Reveal({ as: T = 'div', delay = 0, className = '', style, ...p }) {
  const [ref, seen] = useInView()
  return <T ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ '--d': `${delay}ms`, ...style }} {...p} />
}
export const Cap = ({ sky, children, className = '' }) => <span className={`cap ${className}`}><i className={sky ? 'sky' : ''} />{children}</span>
export const Btn = ({ to, light, className = '', ...p }) => {
  const c = `btn ${light ? 'light' : ''} ${className}`
  return to ? <Link to={to} className={c} {...p} /> : <button type="button" className={c} {...p} />
}
export const Mark = ({ bg = '#FFFFFF', fg = '#1D1F11', className = 'mark' }) => <svg className={className} viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" rx="100" fill={bg} /><path d={N_PATH} fill="none" stroke={fg} strokeWidth="28" strokeLinecap="round" /></svg>
export const RibbonPaths = ({ d = RIBBON, dash = 0 }) => [['#8FBBDD', 54], ['#AAD1EE', 44], ['#CFE5F6', 3]].map(([c, w]) => (
  <path key={c} d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" pathLength="1" strokeDasharray="1 1.1" strokeDashoffset={dash} transform={w === 3 ? 'translate(0,-12)' : undefined} opacity={w === 3 ? 0.8 : 1} />
))
export function PageRibbon() {
  return <svg className="page-ribbon" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{[['#8FBBDD', 54], ['#AAD1EE', 44], ['#CFE5F6', 3]].map(([c, w]) => <path key={c} pathLength="1" d="M-60 620 C 260 700, 520 560, 760 420 C 900 338, 1080 260, 1160 360 C 1230 460, 1080 560, 980 480 C 860 380, 1160 140, 1520 90" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" transform={w === 3 ? 'translate(0,-12)' : undefined} />)}</svg>
}
// A phone that plays its screen animation once it scrolls into view
export function Phone({ i, className = '', play = true }) {
  const [ref, seen] = useInView('0px 0px -15% 0px')
  const [t, setT] = useState(play && !calm() ? 0 : 1)
  useEffect(() => {
    if (!seen || !play || calm()) return
    let raf; const t0 = performance.now(), dur = i === 1 ? 3200 : 2200
    const f = n => { const v = Math.min(1, (n - t0) / dur); setT(v); if (v < 1) raf = requestAnimationFrame(f) }
    raf = requestAnimationFrame(f)
    return () => cancelAnimationFrame(raf)
  }, [seen, i, play])
  return <div ref={ref} className={`phone ${className}`} aria-hidden="true"><div className="phone-in"><Screen i={i} t={t} /></div><b /></div>
}
export function QR() {
  const { d, n } = useMemo(() => {
    const q = qrcode(0, 'M'); q.addData(SITE); q.make()
    const n = q.getModuleCount(); let d = ''
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`
    return { d, n }
  }, [])
  return <svg className="qr" viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges" role="img" aria-label={`QR code that opens ${SITE.replace('https://', '')}`}><path d={d} fill="#1D1F11" /></svg>
}
export function StoreButtons() {
  const dlg = useRef()
  return (
    <>
      <div className="stores"><Btn onClick={() => dlg.current.showModal()}>App Store</Btn><Btn onClick={() => dlg.current.showModal()}>Google Play</Btn></div>
      <dialog ref={dlg} aria-labelledby="dt" onClick={e => e.target === dlg.current && dlg.current.close()}>
        <Mark bg="#AAD1EE" /><h2 id="dt">No app to download, yet</h2>
        <p>nuvo is a concept brand, so it isn't in any app store. You can still scroll through every screen on the home page.</p>
        <Btn onClick={() => dlg.current.close()}>Got it</Btn>
      </dialog>
    </>
  )
}
export function FreezeCard() {
  const [on, set] = useState(false)
  return (
    <div className="freeze">
      <div className={`bank-card sky ${on ? 'frozen' : ''}`}><b>nuvo</b><span className="mono">•••• 4821</span><em>Frozen</em></div>
      <button type="button" role="switch" aria-checked={on} onClick={() => set(!on)}><span><strong>{on ? 'Card frozen' : 'Card active'}</strong><small>{on ? 'Payments are blocked until you unfreeze it.' : 'Tap to freeze it. Try it here.'}</small></span><i /></button>
    </div>
  )
}
