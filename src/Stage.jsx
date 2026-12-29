import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FEATURES } from './data.js'
import { N_PATH, RIBBON, RibbonPaths, calm, cl } from './ui.jsx'
import { Screen } from './Screens.jsx'
import { Nav } from './Layout.jsx'

const ease = x => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
const out3 = x => 1 - Math.pow(1 - x, 3)
const lerp = (a, b, t) => a + (b - a) * t
const rise = (o, dy) => ({ opacity: o, transform: `translateY(${(1 - o) * dy}px)`, pointerEvents: o > 0.5 ? 'auto' : 'none', visibility: o > 0.002 ? 'visible' : 'hidden' })
export const played = { intro: false }

// The stage is drawn at the Figma size (1440x900, or 390 wide on phones) and scaled to the window.
function useStage(ref) {
  const [s, set] = useState({ W: 1440, H: 900, s: 1, mob: false })
  useLayoutEffect(() => {
    const f = () => {
      const w = document.documentElement.clientWidth, h = ref.current.clientHeight, mob = w <= 860
      const k = mob ? Math.min(w / 390, h / 640) : Math.min(w / 1440, h / 900)
      set({ W: w / k, H: h / k, s: k, mob })
    }
    f(); window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [ref])
  return s
}
export function useProgress(ref, smooth = 0.085) {
  const [p, setP] = useState(0)
  useEffect(() => {
    let raf, cur = null
    const f = () => {
      const el = ref.current
      if (el) {
        const r = el.getBoundingClientRect(), to = cl(-r.top / Math.max(1, el.offsetHeight - el.firstElementChild.offsetHeight))
        if (cur == null || calm()) cur = to
        else if (Math.abs(to - cur) > 0.0004) cur += (to - cur) * smooth
        setP(cur)
      }
      raf = requestAnimationFrame(f)
    }
    raf = requestAnimationFrame(f)
    return () => cancelAnimationFrame(raf)
  }, [ref, smooth])
  return p
}

function Intro({ t }) {
  const lk = out3(cl(t / 0.9)), le = out3(cl((t - 1.1) / 0.45))
  return (
    <div className="intro" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => { const k = Math.pow(cl((t - 1.4 - i * 0.055) / 0.6), 2.2); return <div key={i} className="panel" style={{ '--i': i, transform: `skewX(-22deg) translate(${-k * 30}%,${-k * 105}%)` }} /> })}
      <div className="intro-logo" style={{ opacity: 1 - le, transform: `translateY(${-le * 160}px) scale(${0.9 + 0.1 * lk})` }}>
        <svg viewBox="0 0 200 200"><path d={N_PATH} fill="none" stroke="#AAD1EE" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1 1.1" strokeDashoffset={1 - lk} /></svg>
        <span style={{ opacity: cl((t - 0.45) / 0.35) }}>nuvo</span>
      </div>
    </div>
  )
}

export default function Stage() {
  const run = useRef(), sticky = useRef()
  const { W, H, s, mob } = useStage(sticky)
  const p = useProgress(run)
  const [t, setT] = useState(() => played.intro || calm() || window.scrollY > 40 ? 99 : 0)
  useEffect(() => {
    if (t === 99) { played.intro = true; return }
    let raf, t0 = null
    const f = n => { t0 ??= n; const v = (n - t0) / 1000; setT(v < 4.2 ? v : 99); if (v < 4.2) raf = requestAnimationFrame(f); else played.intro = true }
    document.fonts.ready.then(() => { raf = requestAnimationFrame(f) })
    return () => cancelAnimationFrame(raf)
  }, []) // eslint-disable-line

  const seg = (a, b) => cl((p - a) / (b - a))
  const ii = cl((t - 1.55) / 1.7), iseg = (a, b) => cl((ii - a) / (b - a))
  const m = ease(seg(0.10, 0.26)), out = 1 - m
  const kT = out3(iseg(0.23, 0.63)), kA = out3(iseg(0.09, 0.49)), kB = out3(iseg(0.02, 0.42)), kC = out3(iseg(0.16, 0.56))
  const cx = W / 2
  // hero cluster scale/centre and phone scale/centre
  const hs = mob ? Math.max(0.46, Math.min(0.56, (H - 330) / 600)) : 1, hy = mob ? Math.max(318, H * 0.49) : H / 2
  const ps = mob ? Math.max(0.5, Math.min(0.8, (H - 246) / 740)) : 1, py = mob ? 172 + 370 * ps : H / 2
  const X = x => cx + (x - (mob ? 770 : 720)) * hs, Y = y => hy + (y - 450) * hs
  const w = lerp(340, 336, m), h = lerp(430, 716, m)
  const box = (x, y, rot, k, bw = 340, bh = 430) => ({ left: x - bw / 2, top: y - bh / 2, width: bw, height: bh, transform: `rotate(${rot}deg) scale(${k})` })
  const off = 760 * hs
  const top = { ...box(lerp(X(770), cx, m), lerp(Y(455), py, m) + (1 - kT) * off, lerp(13, 0, m) + (1 - kT) * 18, lerp(hs, ps, m), w, h), borderRadius: lerp(2, 48, m) }
  const B = { ...box(lerp(X(830), X(1260), m) + (1 - kB) * 260 * hs, lerp(Y(420), Y(300), m) + (1 - kB) * off, lerp(24, 40, m) + (1 - kB) * 22, hs), opacity: out }
  const A = { ...box(lerp(X(715), X(260), m) - (1 - kA) * 260 * hs, lerp(Y(445), Y(380), m) + (1 - kA) * off, lerp(-13, -30, m) - (1 - kA) * 22, hs), opacity: out }
  const C = { ...box(lerp(X(745), X(300), m), lerp(Y(430), Y(640), m) + (1 - kC) * off, lerp(-2, -16, m) - (1 - kC) * 10, hs), opacity: out }
  const heroO = 1 - seg(0.05, 0.16), heroIn = heroO * iseg(0.66, 0.92)
  const letter = i => ({ transform: `translateY(${(1 - out3(iseg(0.30 + i * 0.06, 0.62 + i * 0.06))) * 110}%)`, opacity: iseg(0.30 + i * 0.06, 0.45 + i * 0.06) })
  const dash = ii < 1 ? 1 - out3(iseg(0.45, 0.95)) : -seg(0, 0.12)
  const wide = !mob && W > 1500
  const d = wide ? 'M-500 790 C -340 790,-200 740,-60 700 ' + RIBBON.slice(RIBBON.indexOf('C')) + ' C 1700 120,1900 112,2200 120' : RIBBON
  const ribT = mob ? `translate(${cx} ${hy}) scale(.5 .56) translate(-775 -450)` : `translate(${cx - 720} ${H / 2 - 450})`

  const ft = ease(seg(0.26, 0.34)), brandO = seg(0.35, 0.38) * (1 - seg(0.41, 0.43))
  const logoO = seg(0.33, 0.345) * (1 - seg(0.41, 0.43)), logoDash = 1 - ease(seg(0.34, 0.39))
  const s0 = 0.43, len = (1 - s0) / 7
  const starts = [0, 0.10, 0.26, ...FEATURES.map((_, i) => s0 + i * len)]
  let active = 0; starts.forEach((v, i) => { if (p >= v - 0.001) active = i })
  const go = i => { const el = run.current; const at = [0, 0.2, 0.4][i] ?? Math.min(1, s0 + (i - 3) * len + len * 0.7); window.scrollTo({ top: el.offsetTop + at * (el.offsetHeight - sticky.current.offsetHeight), behavior: 'smooth' }) }
  const ribbonO = 1 - seg(0.08, 0.14)
  const ribbon = front => ribbonO > 0 && <svg className="ribbon" style={{ zIndex: front ? 6 : 1, opacity: ribbonO }} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
    {front && <defs><clipPath id="front"><rect x="-600" y="560" width="3000" height="600" /></clipPath></defs>}
    <g transform={ribT}><g clipPath={front ? 'url(#front)' : undefined}><RibbonPaths d={d} dash={dash} /></g></g>
  </svg>

  return (
    <div ref={run} className="runway">
      <section ref={sticky} className="sticky">
        <div className={`stage ${mob ? 'mob' : ''}`} style={{ width: W, height: H, transform: `scale(${s})` }}>
          <div className="grain" />
          <h1 className="hero-p" style={rise(heroIn, -30)}><b>nuvo®</b> — a bank account that lives in your pocket. Spend, send and save in any currency, with every fee shown up front and your money locked down.</h1>
          <div className="ticks" style={{ opacity: 1 - heroO, visibility: heroO < 0.98 ? 'visible' : 'hidden' }}>
            {starts.map((_, i) => <button type="button" key={i} aria-label={`Go to ${['start', 'cards', 'logo', ...FEATURES.map(f => f.label)][i]}`} aria-current={i === active} onClick={() => go(i)} />)}
          </div>
          <div className="word" style={{ opacity: 1 - seg(0.12, 0.24), transform: `translateY(${160 * m}px)` }} aria-hidden="true">
            <span>{[...'nuvo'].map((c, i) => <i key={i} style={letter(i)}>{c}</i>)}</span>
            <sup style={{ transform: `scale(${0.4 + 0.6 * out3(iseg(0.6, 0.86))})`, opacity: iseg(0.6, 0.75) }}>®</sup>
          </div>
          <span className="est" style={rise(heroIn, -30)}>Est. 2026</span>
          <span className="free" style={rise(heroIn, -30)}>Free on iOS &amp; Android</span>
          {ribbon(false)}
          {out > 0 && <>
            <div className="hcard dark" style={{ ...B, zIndex: 2 }} aria-hidden="true"><b>nuvo</b><div><span>•••• 0937</span><span>METAL</span></div></div>
            <div className="hcard sky" style={{ ...A, zIndex: 3 }} aria-hidden="true"><b>nuvo</b><div><span>•••• 4821</span><span>DEBIT</span></div></div>
            <div className="hcard photo" style={{ ...C, zIndex: 4 }}><img src="/img/cafe.webp" alt="Blue card held over a card reader in a cafe" /></div>
          </>}
          <div className="top-card" style={top}>
            <img src="/img/tap.webp" alt="Hand tapping a light blue card on a contactless card reader" style={{ height: Math.max(h, w * 840 / 660) }} />
            <div className="fill" style={{ background: '#AAD1EE', clipPath: `circle(${ft * 420}px at 50% 50%)` }} />
            {logoO > 0 && <div className="fill logo" style={{ opacity: logoO }}>
              <svg viewBox="0 0 200 200"><path d={N_PATH} fill="none" stroke="#1D1F11" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1 1.1" strokeDashoffset={logoDash} /><path d="M62 46 C 62 90, 62 118, 62 146 C 68 92, 92 76, 112 80 C 134 86, 138 112, 138 146" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".5" pathLength="1" strokeDasharray="1 1.1" strokeDashoffset={logoDash} /></svg>
              <span style={{ opacity: seg(0.385, 0.40) }}>nuvo</span>
            </div>}
            {FEATURES.map((f, i) => {
              const a = s0 + i * len, b = a + len, o = seg(a, a + 0.018) * (i === 6 ? 1 : 1 - seg(b - 0.012, b))
              return o > 0 && <div key={f.slug} className="fill" style={{ opacity: o }}><Screen i={i} t={seg(a + 0.01, b - 0.015)} /></div>
            })}
          </div>
          {ribbon(true)}
          <div className="bezel" style={{ left: cx - 180, top: py - 370, transform: `scale(${ps})`, opacity: seg(0.20, 0.27) }} aria-hidden="true"><b /></div>
          <Copy o={brandO} label="Meet nuvo" title="One app for every money move" foot={172 + 740 * ps}><p>Spend, save, send, budget and invest from a single account built around how you actually live.</p></Copy>
          {FEATURES.map((f, i) => {
            const a = s0 + i * len, b = a + len, o = seg(a, a + 0.018) * (i === 6 ? 1 : 1 - seg(b - 0.012, b))
            return <Copy key={f.slug} o={o} label={`${String(i + 2).padStart(2, '0')} — ${f.label}`} title={f.title} to={`/personal/${f.slug}`} foot={172 + 740 * ps}>
              <div><b>{f.t1}</b><span>{f.d1}</span></div><div><b>{f.t2}</b><span>{f.d2}</span></div>
            </Copy>
          })}
        </div>
        <div className="stage-nav" style={{ opacity: iseg(0.6, 0.85), transform: `translateY(${(1 - iseg(0.6, 0.85)) * -16}px)`, ...(mob ? {} : { '--nu': `${s * 10}px` }) }}><Nav /></div>
        {t < 2.6 && <Intro t={t} />}
      </section>
    </div>
  )
}
const Copy = ({ o, label, title, to, foot, children }) => (
  <>
    <div className="copy-l" style={rise(o, 24)}><span className="cap"><i className="sky" />{label}</span><h2>{to ? <Link to={to} tabIndex={o > 0.5 ? 0 : -1}>{title}</Link> : title}</h2></div>
    <div className="copy-r" style={{ ...rise(o, 24), '--foot': `${foot + 14}px` }}>{children}</div>
  </>
)
