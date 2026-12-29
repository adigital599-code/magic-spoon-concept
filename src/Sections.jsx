import { useEffect, useRef, useState } from 'react'
import { FAQ, PLANS, QUOTES } from './data.js'
import { Btn, Cap, Mark, QR, Reveal, StoreButtons, cl, useInView } from './ui.jsx'
import { useProgress } from './Stage.jsx'

const out3 = x => 1 - Math.pow(1 - x, 3)
export const SecCards = {
  amount: <><span className="mono">PROTECTED</span><b className="big">[AMOUNT]</b><p>Deposits held with [PARTNER BANK] and covered per person.</p></>,
  lock: <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2" /></svg><b>Encrypted end to end</b></>,
  watch: <><span className="mono">FRAUD WATCH · NOW</span><div className="alert"><b>Was this you?</b><p>$482.00 at an online store in another country.</p></div><div className="pair"><span>It was me</span><span>Block card</span></div></>,
  freeze: <><div className="mini"><b>nuvo</b><span className="mono">•••• 4821</span><em>Frozen</em></div><b>Freeze in one tap</b></>,
  face: <><svg className="face" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 14V8a4 4 0 0 1 4-4h6M34 4h6a4 4 0 0 1 4 4v6M44 34v6a4 4 0 0 1-4 4h-6M14 44H8a4 4 0 0 1-4-4v-6" /><path d="M17 18v3M31 18v3M24 18v9h-2M18 33c3.5 3 8.5 3 12 0" /></svg><b>Face ID on every payment</b></>,
}
const SEC = [['dark', 'amount'], ['stone', 'lock'], ['white', 'watch'], ['white', 'freeze'], ['sky', 'face']]
export const TrustCopy = () => <><p>Your balance is held with [PARTNER BANK] and protected up to [AMOUNT]. Every login and payment is encrypted.</p></>
export const TrustPoints = () => <div className="points"><div><b>You stay in control</b><p>Freeze cards, set limits and approve payments with Face ID.</p></div><div><b>Eyes on it, 24/7</b><p>Unusual payments are paused and checked with you first.</p></div><ul><li>[Regulator] licensed</li><li>PCI DSS [level]</li><li>GDPR compliant</li></ul></div>

export function Trust() {
  const run = useRef(), tq = useProgress(run)
  const [te, setTe] = useState(0)
  useEffect(() => {
    const f = () => { const r = run.current?.getBoundingClientRect(); if (r) setTe(cl((innerHeight - r.top) / (innerHeight * 0.8))) }
    f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f)
  }, [])
  const sg = (a, b) => cl((tq - a) / (b - a)), hb = sg(0.10, 0.30), teB = 1 - Math.min(1, te * 1.15)
  // offsets from the centre of the stage, in rem at the 1440 frame
  const from = [[-65, 30, -18], [65, 16, 16], [-59, -10, 12], [61, 42, -14], [0, 76, 6]]
  const to = [[-1, -1, -7], [1.5, -2, 5], [-0.5, 0.2, -2], [1, -1.5, 8], [0, -0.5, -1]]
  const so = sg(0.84, 0.96), side = { opacity: so, transform: `translateY(${(1 - so) * 24}px)` }
  return (<>
    <div ref={run} className="trust">
      <section className="trust-stage">
        <div className="grain" />
        <div className="trust-head" style={{ opacity: (1 - hb) * (1 - teB), filter: `blur(${hb * 14 + teB * 18}px)`, transform: `scale(${1 - hb * 0.04})` }}><span>Not for everyone's eyes.</span><h2>Only yours.</h2></div>
        <div className="sec-stack">{SEC.map(([c, k], i) => {
          const v = out3(sg(0.22 + i * 0.09, 0.50 + i * 0.09)), g = n => from[i][n] + (to[i][n] - from[i][n]) * v
          return <div key={k} className={`sec-card ${c}`} style={{ opacity: Math.min(1, v * 2.5), transform: `translate(calc(${g(0)}rem*var(--sx,1)),${g(1)}rem) rotate(${g(2)}deg) scale(${0.88 + 0.12 * v})`, zIndex: i + 1 }}>{SecCards[k]}</div>
        })}</div>
        <div className="trust-l" style={side}><Cap>Trust &amp; security</Cap><h2>Safe by design, not by chance</h2><TrustCopy /></div>
        <div className="trust-r" style={side}><TrustPoints /></div>
      </section>
      <div className="fog" />
    </div>
    <Reveal className="trust-more"><TrustPoints /></Reveal>
  </>)
}

const FAN = [[-3, -3.4, -8], [-0.8, -2.2, -3], [1.4, -2.6, 4], [3.2, -3.8, 9]]
const TONE = ['white', 'sky', 'stone', 'dark']
export function Plans({ fog, h1 }) {
  const [sel, pick] = useState(2), [yearly, setY] = useState(false)
  const s = PLANS[sel], H = h1 ? 'h1' : 'h2'
  let k = 0
  return (
    <section className="plans" id="plans">
      {fog && <div className="fog" />}<div className="grain" />
      <Reveal className="plans-in">
        <div className="plans-l"><Cap>Plans</Cap><H>One account, four ways to carry it</H><p>Start free and upgrade any time. Every plan comes with the same protection.</p></div>
        <div className="plans-c">
          <div className="seg" role="group" aria-label="Billing"><button type="button" aria-pressed={!yearly} onClick={() => setY(false)}>Monthly</button><button type="button" aria-pressed={yearly} onClick={() => setY(true)}>Yearly · 2 months free</button></div>
          <div className="deck">{PLANS.map((p, i) => {
            const f = i === sel ? [0, 0, -1.5] : FAN[k++]
            return <button type="button" key={p.name} aria-label={`Show ${p.name} plan`} className={`bank-card ${TONE[i]}`} onClick={() => pick(i)} style={{ transform: `translate(${f[0]}rem,${f[1]}rem) rotate(${f[2]}deg) scale(${i === sel ? 1 : 0.9})`, zIndex: i === sel ? 10 : k }}><b>nuvo</b><small>{p.name}</small><i /><span className="mono">•••• {p.num}</span></button>
          })}</div>
          <p className="price" aria-live="polite"><b key={sel + '' + yearly}>{yearly ? s.y : s.m}</b> {s.m === '$0' ? 'forever' : yearly ? '/ year' : '/ month'}</p>
          <div className="seg names" role="group" aria-label="Plan">{PLANS.map((p, i) => <button type="button" key={p.name} aria-pressed={i === sel} onClick={() => pick(i)}>{p.name}</button>)}</div>
          <Btn to={`/get-the-app?plan=${s.name.toLowerCase()}`} className="wide">{s.m === '$0' ? 'Open free account' : `Get ${s.name}`}</Btn>
        </div>
        <div className="plans-r" key={sel}><span className="mono">PLAN 0{sel + 1} / {s.name.toUpperCase()}</span><h3>{s.tag}</h3><ul>{s.perks.map(x => <li key={x}>{x}</li>)}</ul></div>
      </Reveal>
      <p className="small">Sample prices for the design. Fees and limits apply, see [plan terms].</p>
    </section>
  )
}

export function Quotes() {
  const [q, set] = useState(0), n = QUOTES.length
  return (
    <section className="quotes panel">
      <div className="grain screen" /><Cap sky>What people say</Cap>
      <div className="qstack">{QUOTES.map(([head, body, role, name], i) => {
        const slot = (i - q + n) % n
        return <article key={name} className={`q s${slot}`} aria-hidden={slot !== 0}><h3>{head}</h3><div className="who"><i>{name.split(' ').map(w => w[0]).join('').slice(0, 2)}</i><b>{name}</b><span>{role}</span></div><p>{body}</p></article>
      })}<button type="button" aria-label="Next review" onClick={() => set((q + 1) % n)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg></button></div>
      <p className="small">Sample reviews for the design</p>
    </section>
  )
}

export function Faq({ h1 }) {
  const [msg, setMsg] = useState({ q: FAQ[0][0], a: FAQ[0][1], n: 0 }), [typing, setTyping] = useState(false), [text, setText] = useState('')
  const timer = useRef(), H = h1 ? 'h1' : 'h2'
  useEffect(() => () => clearTimeout(timer.current), [])
  const ask = (q, a) => { setMsg(m => ({ q, a, n: m.n + 1 })); setTyping(true); clearTimeout(timer.current); timer.current = setTimeout(() => setTyping(false), 700) }
  const send = e => {
    e.preventDefault(); const t = text.trim(); if (!t) return
    const words = t.toLowerCase().match(/[a-z]+/g) ?? []
    const best = FAQ.map(f => [words.filter(w => w.length > 2 && f[2].split(' ').includes(w)).length, f]).sort((a, b) => b[0] - a[0])[0]
    ask(t, best[0] ? best[1][1] : 'This is a demo chat, so I only know the questions on this page. Try asking about fees, travel, salary or plans.'); setText('')
  }
  return (
    <section className="faq panel" id="faq">
      <div className="grain" />
      <Reveal className="faq-l"><Cap sky>FAQ</Cap><H>Go on, ask us anything</H><p>Tap a question. A real person answers in the app around the clock.</p>
        <div className="chips">{FAQ.map(([q, a]) => <button type="button" key={q} aria-pressed={msg.q === q} onClick={() => ask(q, a)}>{q}</button>)}</div></Reveal>
      <Reveal className="chat" delay={120}>
        <header><Mark /><div><b>nuvo support</b><span>Online now · replies in minutes</span></div></header>
        <div className="log" aria-live="polite"><p className="hi">Hi! Ask me anything about your account, cards or moving money.</p><p key={'q' + msg.n} className="me">{msg.q}</p><p key={'a' + msg.n + typing} className={typing ? 'dots' : ''}>{typing ? <><i /><i /><i /></> : msg.a}</p></div>
        <form onSubmit={send}><input value={text} onChange={e => setText(e.target.value)} placeholder="Type your question…" aria-label="Type your question" maxLength={140} /><button aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button></form>
      </Reveal>
    </section>
  )
}

export function Download({ h1, plan }) {
  const [ref, seen] = useInView('0px 0px -25% 0px')
  return (
    <section ref={ref} className={`download panel ${seen ? 'in' : ''}`}>
      <div className="grain" /><Cap>{plan ? `Get ${plan}` : 'Get the app'}</Cap>
      {h1 ? <h1 className="sb"><span>Scan.</span> <span>Bank.</span></h1> : <h2 className="sb"><span>Scan.</span> <span>Bank.</span></h2>}
      <div className="qr-card"><QR /><div><b>Point your camera here</b><i /></div></div>
      <div className="get"><p>Or grab it from your store. Free to open, no paperwork.</p><StoreButtons /></div>
    </section>
  )
}
