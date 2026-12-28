import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORIES, fullName, pathOf } from './data.js'

export function useInView(margin = '0px 0px -12% 0px') {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { rootMargin: margin })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [margin])
  return [ref, seen]
}
// true while the orange intro panel is still on screen (first visit to Home)
export const intro = { pending: false }
// A line that rises from behind a hidden edge
export const Line = ({ children, className = '' }) => <span className={`ln ${className}`}><i>{children}</i></span>
export function Reveal({ as: T = 'div', className = '', delay = 0, style, ...p }) {
  const [ref, seen] = useInView()
  return <T ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ '--d': `${delay}ms`, ...style }} {...p} />
}
// Two-line heading: each line rises from behind a hidden edge, the second a beat later
export function Heading({ a, b, as: T = 'h2', className = '' }) {
  const [ref, seen] = useInView()
  return <T ref={ref} className={`heading ${seen ? 'in' : ''} ${className}`}><Line>{a}</Line> <Line className="o">{b}</Line></T>
}
// Letters start as pale orange, then fill in one by one with a small wobble
export function LetterHeading({ a, b, as: T = 'h2' }) {
  const [ref, seen] = useInView('0px 0px -22% 0px')
  const letters = (text, start) => [...text].map((c, i) => c === ' ' ? ' ' : <i key={i} style={{ '--d': `${start + i * 45}ms` }}>{c}</i>)
  return <T ref={ref} className={`heading letters ${seen ? 'in' : ''}`} aria-label={`${a} ${b}`}><span aria-hidden="true">{letters(a, 0)}</span><span className="o" aria-hidden="true">{letters(b, 340)}</span></T>
}
export const Arrow = ({ className = '' }) => (
  <span className={`arrow ${className}`} aria-hidden="true"><svg viewBox="0 0 42 42" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"><path d="M10 33 32 9M19 10.5 32 9l1 13" /></svg></span>
)
export const Btn = ({ to, solid, dark, pop, className = '', ...p }) => {
  const [ref, seen] = useInView('0px 0px -6% 0px')
  if (pop) { p.ref = ref; className += seen ? ' pop in' : ' pop' }
  const cls = `btn ${solid ? 'solid' : ''} ${dark ? 'dark' : ''} ${className}`
  return to ? <Link to={to} className={cls} {...p} /> : <button type="button" className={cls} {...p} />
}
export function Photo({ p, eager }) {
  const s = p.crop ? { left: `${p.crop[0]}%`, top: `${p.crop[1]}%`, width: `${p.crop[2]}%` } : { left: '-12%', top: '-6.5%', width: '124%' }
  return <span className="photo"><img src={`/img/${p.img}.webp`} alt={`${fullName(p)} ${p.kind === 'pack' ? 'tray' : 'box'}`} style={s} loading={eager ? 'eager' : 'lazy'} /></span>
}
export function ProductCard({ p, delay = 0 }) {
  return (
    <Reveal delay={delay} className="card-wrap">
      <Link to={pathOf(p)} className="card" aria-label={fullName(p)}>
        <span className="card-img"><Photo p={p} /><Arrow /></span>
        <span className={`card-name ${p.name.length > 20 ? 'long' : ''}`}><i>{p.name}{p.note && <small>({p.note})</small>}</i></span>
      </Link>
    </Reveal>
  )
}
export function PackCard({ p, delay = 0, titled }) {
  return (
    <Reveal delay={delay} className="card-wrap">
      <Link to={pathOf(p)} className="card pack" aria-label={`${p.name}, ${p.boxes} boxes, ${p.save}`}>
        <span className="card-img"><Photo p={p} /><span className="save">{p.save}</span><Arrow /></span>
        {titled && <span className="card-name"><i>{p.name}<small>({p.boxes} boxes)</small></i></span>}
      </Link>
    </Reveal>
  )
}
export function Tabs({ value, onChange, all }) {
  const tabs = all ? [{ id: 'all', label: 'All' }, ...CATEGORIES] : CATEGORIES
  const [ref, seen] = useInView('0px 0px -6% 0px')
  return (
    <div ref={ref} className={`tabs pop ${seen ? 'in' : ''}`} role="group" aria-label="Filter by category">
      {tabs.map(t => <button key={t.id} type="button" aria-pressed={value === t.id} onClick={() => onChange(t.id)}>{t.label}</button>)}
    </div>
  )
}
export const Stepper = ({ qty, onChange, min = 1, label }) => (
  <div className="stepper" role="group" aria-label={`Quantity of ${label}`}>
    <button type="button" aria-label="One less" disabled={qty <= min} onClick={() => onChange(qty - 1)}>−</button>
    <span aria-live="polite">{qty}</span>
    <button type="button" aria-label="One more" disabled={qty >= 99} onClick={() => onChange(qty + 1)}>+</button>
  </div>
)
export const Swirl = () => (
  <svg className="swirl" viewBox="0 0 1440 1024" fill="none" aria-hidden="true"><path pathLength="1" d="M0 488.15C149.6 488.15 219.551 304.525 390.118 462.289C408.918 479.677 415.913 488.15 442.563 514.734C961.695 1032.56 -463.497 1042.68 328.425 514.734C338.713 507.875 372.44 490.729 415.913 488.15C514.105 482.326 1006.38 692.297 1107.83 617.15C1234.93 522.997 1052.86 385.245 945.514 232.163C831.068 68.95 1172.91 20.2016 1269.06 9.43717C1305.72 8.56047 1373.79 8.56047 1454.24 13.7175" strokeWidth="76" strokeLinejoin="round" stroke="#F3E0B5" /></svg>
)
// Same swirl, redrawn to the taller phone frame
export const SwirlPhone = () => (
  <svg className="swirl swirl-phone" viewBox="0 0 390 560" fill="none" aria-hidden="true"><path pathLength="1" d="M352 -40C300 -8 270 28 286 64C306 108 372 128 430 172C474 212 402 240 330 238C228 236 122 222 42 318C-10 384 40 440 110 426C192 406 258 330 190 252C150 206 60 200 -30 232" strokeWidth="30" strokeLinejoin="round" stroke="#F3E0B5" /></svg>
)
export function MixPanel() {
  const [copy, copySeen] = useInView()
  const [box, boxSeen] = useInView('0px 0px -4% 0px')
  return (
    <section className="mix">
      <div ref={copy} className={`mix-copy ${copySeen ? 'in' : ''}`}>
        <h2 className={`heading ${copySeen ? 'in' : ''}`}><Line>Create The</Line> <Line className="o">Perfect Mix</Line></h2>
        <p><Line>Build your own box with all your favorite flavors.</Line></p>
        <Btn to="/custom-box" solid pop>Build Your Box</Btn>
        <Link to="/custom-box?plan=subscribe" className="sub">Subscribe &amp; Save 26%</Link>
      </div>
      <div ref={box} className={`mix-box ${boxSeen ? 'in' : ''}`}><img src="/img/bundle.webp" alt="Open custom box holding Fruity, Frosted, Cocoa and Peanut Butter" loading="lazy" /></div>
    </section>
  )
}
