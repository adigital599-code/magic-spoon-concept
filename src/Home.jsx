import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { PACKS, PRODUCTS, REVIEWS, catLabel } from './data.js'
import { Btn, Heading, LetterHeading, MixPanel, PackCard, ProductCard, Reveal, Swirl, SwirlPhone, Tabs, intro, useInView } from './ui.jsx'

function Hero() {
  const [first] = useState(() => intro.pending)
  return (
    <section className={`hero ${first ? '' : 'again'}`}>
      <Swirl /><SwirlPhone />
      <svg className="shadows" viewBox="0 0 1440 1024" aria-hidden="true">
        <defs><filter id="b1"><feGaussianBlur stdDeviation="2.5" /></filter></defs>
        <path filter="url(#b1)" opacity=".75" fill="#DDD2BD" d="M45.6417 740.185L301.124 881.747L238.536 559.568L155.808 499.558L-92.9921 641.76Z" />
        <path filter="url(#b1)" opacity=".72" fill="#D9C8B8" d="M814.562 444.928H840.436L638.619 697.976V672.62L814.562 444.928Z" />
      </svg>
      <h1><span>Not Your</span> <span>Usual <em>Cereal</em></span></h1>
      <img className="hero-box" src="/img/hero.webp" alt="A Fruity box standing beside an open Frosted box spilling colourful loops" fetchPriority="high" />
      <img className="star" src="/img/star.webp" alt="" /><img className="spark" src="/img/spark.webp" alt="" />
      <p>Big cereal flavor, packed with protein and less sugar. The cereal you crave, with ingredients you'll feel good about.</p>
      <div className="hero-cta"><Btn to="/custom-box">Build Your Bundle</Btn><Btn to="/flavors" solid>Shop Now</Btn></div>
    </section>
  )
}
const RIBBONS = {
  desk: {
    box: '0 1024 1440 290', width: 117, dy: 6,
    path: 'M15 1140.49C415.604 1140.49 1044.7 1383.04 1399.26 1142.87C1423.39 1126.53 1436.33 1117.19 1443.37 1112.53C1446.91 1110.19 1465.4 1097.88 1469 1092',
    text: 'M-120 1140.49H15C415.604 1140.49 1044.7 1383.04 1399.26 1142.87C1423.39 1126.53 1436.33 1117.19 1443.37 1112.53C1470 1094 1500 1070 1560 1010',
    line: 'Bring bold flavors and better ingredients to your breakfast bowl. A Little More Crunch. ',
  },
  phone: {
    box: '0 0 390 104', width: 50, dy: 5,
    path: 'M-40 32C70 26 180 80 280 72C330 68 370 52 430 26',
    text: 'M-40 32C70 26 180 80 280 72C330 68 370 52 430 26',
    line: "The cereal you crave, with ingredients you'll feel good about. ",
  },
}
function Ribbon({ kind }) {
  const { box, width, dy, path, text, line } = RIBBONS[kind]
  const [x, y, w, h] = box.split(' ').map(Number)
  const [ref, seen] = useInView('0px 0px -4% 0px')
  const tp = useRef(), txt = useRef()
  useEffect(() => {
    if (!seen) return
    let raf, len = 0, live = true
    const t0 = performance.now(), copies = kind === 'phone' ? 4 : 3, speed = kind === 'phone' ? 0.024 : 0.06
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    document.fonts.ready.then(() => { if (txt.current) len = txt.current.getComputedTextLength() / copies })
    const io = new IntersectionObserver(([e]) => { live = e.isIntersecting })
    io.observe(ref.current)
    const tick = t => {
      if (live && len) tp.current?.setAttribute('startOffset', -(((t - t0) * speed) % len))
      raf = requestAnimationFrame(tick)
    }
    if (!still) raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [seen, ref, kind])
  return (
    <svg ref={ref} className={`ribbon ${kind} ${seen ? 'in' : ''}`} viewBox={box} role="img" aria-label={line}>
      <defs>
        <path id={`rb-${kind}`} d={text} />
        <mask id={`rm-${kind}`} maskUnits="userSpaceOnUse" x={x - 100} y={y - 30} width={w + 260} height={h + 60}><path className="rm" pathLength="1" d={path} stroke="#fff" strokeWidth={width + 1} strokeLinecap="round" strokeLinejoin="round" fill="none" /></mask>
      </defs>
      <g mask={`url(#rm-${kind})`}>
        <path d={path} stroke="#D07330" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <text ref={txt} dy={dy} xmlSpace="preserve"><textPath ref={tp} href={`#rb-${kind}`}>{line.repeat(kind === 'phone' ? 4 : 3)}</textPath></text>
      </g>
    </svg>
  )
}
function Reviews() {
  const [i, set] = useState(0)
  const [ref, seen] = useInView('0px 0px -25% 0px')
  const r = REVIEWS[i], go = d => set((i + d + REVIEWS.length) % REVIEWS.length)
  return (
    <section ref={ref} className={`review ${seen ? 'in' : ''}`} aria-label="Sample reviews">
      <Link to={`/flavors/${r.slug}`} className="review-box" key={i} style={{ '--spot': r.spot }}><img src={`/img/${r.img}.webp`} alt={`${r.slug.replace('-', ' ')} box`} loading="lazy" /></Link>
      <div className="review-copy">
        <svg className="quote" viewBox="0 0 52 38" fill="#E8892B" aria-hidden="true"><path d="M13 0h12L18 18h6v20H0V20ZM41 0h11l-6 18h6v20H28V20Z" /></svg>
        <div key={i} className="swap" aria-live="polite">
          <div className="stars" aria-hidden="true">★★★★★</div>
          <blockquote>{r.text}</blockquote>
          <p><b>{r.who}</b> · Sample review · {r.flavor}</p>
        </div>
        <div className="arrows"><button type="button" aria-label="Previous review" onClick={() => go(-1)}>←</button><button type="button" aria-label="Next review" onClick={() => go(1)}>→</button></div>
      </div>
    </section>
  )
}
export default function Home() {
  const [cat, setCat] = useState('cereals')
  const list = PRODUCTS.filter(p => p.cat === cat)
  return (
    <>
      <Hero />
      <Ribbon kind="desk" /><Ribbon kind="phone" />
      <section className="favs" id="flavours">
        <Heading a="Find Your" b="Favourite" className="black" />
        <Tabs value={cat} onChange={setCat} />
        <div className="grid" key={cat}>
          {list.map((p, i) => <ProductCard key={p.slug} p={p} delay={(i % 3) * 90} />)}
          {list.length % 3 === 2 && <Reveal delay={180} className="card-wrap"><Link to="/custom-box" className="cta-card"><span>Mix {catLabel(cat)}</span><span className="o">Into A Box</span><small>Pick four or six favourites</small></Link></Reveal>}
        </div>
        <Btn to="/flavors" dark pop className="explore">Explore All</Btn>
      </section>
      <section className="packs">
        <LetterHeading a="Pick The" b="Perfect Pack" />
        <div className="grid two">{PACKS.map((p, i) => <PackCard key={p.slug} p={p} delay={i * 110} />)}</div>
        <div className="pack-cta"><Btn to="/packs" dark pop>Explore All Packs</Btn><Btn to="/custom-box" solid pop>Customize Your Pack</Btn></div>
      </section>
      <MixPanel />
      <section className="loved"><Heading a="Loved By" b="Cereal Fans" /><Reviews /></section>
    </>
  )
}
