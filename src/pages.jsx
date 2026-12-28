import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { useCart } from './cart.jsx'
import { CATEGORIES, PACKS, PRODUCTS, catLabel, findPack, findProduct, fullName, pathOf } from './data.js'
import { Btn, Heading, LetterHeading, MixPanel, PackCard, Photo, ProductCard, Reveal, Stepper, Swirl, Tabs } from './ui.jsx'

export function Flavors() {
  const [sp, setSp] = useSearchParams()
  const cat = sp.get('cat') ?? 'all'
  const best = cat === 'bestsellers'
  const known = best || CATEGORIES.some(c => c.id === cat)
  const list = best ? PRODUCTS.filter(p => p.best) : known ? PRODUCTS.filter(p => p.cat === cat) : PRODUCTS
  return (
    <div className="page">
      <Heading as="h1" a={best ? 'Everyone’s' : 'All The'} b={best ? 'Bestsellers' : known ? catLabel(cat) : 'Flavors'} key={cat} />
      <Tabs all value={known ? cat : 'all'} onChange={id => setSp(id === 'all' ? {} : { cat: id }, { replace: true, preventScrollReset: true })} />
      <p className="count" aria-live="polite">{list.length} flavors</p>
      <div className="grid" key={'g' + cat}>{list.map((p, i) => <ProductCard key={p.slug} p={p} delay={(i % 3) * 90} />)}</div>
      <MixPanel />
    </div>
  )
}
export function Packs() {
  return (
    <div className="page">
      <LetterHeading as="h1" a="Pick The" b="Perfect Pack" />
      <div className="grid two">{PACKS.map((p, i) => <PackCard key={p.slug} p={p} titled delay={i * 110} />)}</div>
      <MixPanel />
    </div>
  )
}
export function Detail({ kind }) {
  const { slug } = useParams()
  const p = kind === 'pack' ? findPack(slug) : findProduct(slug)
  return p ? <DetailView key={slug} p={p} /> : <NotFound />
}
function DetailView({ p }) {
  const { add } = useCart()
  const [qty, setQty] = useState(1)
  const pack = p.kind === 'pack'
  const list = pack ? PACKS : PRODUCTS.filter(x => x.cat === p.cat)
  const at = list.indexOf(p), prev = list[(at - 1 + list.length) % list.length], next = list[(at + 1) % list.length]
  const more = pack ? p.inside.slice(0, 3).map(findProduct) : [...list.filter(x => x !== p), ...PRODUCTS.filter(x => x.cat !== p.cat && x.best)].slice(0, 3)
  return (
    <div className="page detail-page">
      <nav className="crumbs" aria-label="Breadcrumb"><Link to={pack ? '/packs' : '/flavors'}>{pack ? 'Packs' : 'Flavors'}</Link>{!pack && <><i>/</i><Link to={`/flavors?cat=${p.cat}`}>{catLabel(p.cat)}</Link></>}<i>/</i><span aria-current="page">{p.name}</span></nav>
      <section className="detail">
        <div className={`detail-img ${pack ? 'pack' : ''}`}><Photo p={pack ? { ...p, crop: [-14, 9, 128] } : p} eager />{p.save && <span className="save">{p.save}</span>}</div>
        <div className="detail-copy">
          <p className="kicker">{pack ? `${p.boxes} boxes` : catLabel(p.cat)}</p>
          <h1 className={p.name.length > 13 ? 'long' : ''}>{p.name}</h1>
          <p className="lead">{p.blurb}</p>
          {p.facts && <dl className="facts">{[['Protein', p.facts.protein], ['Net carbs', p.facts.carbs], ['Sugar', p.facts.sugar]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
          {p.taste && <ul className="taste" aria-label="Taste">{p.taste.map(t => <li key={t}>{t}</li>)}</ul>}
          {pack && <ul className="inside">{p.inside.map(findProduct).map(x => <li key={x.slug}><Link to={pathOf(x)}><img src={`/img/${x.img}.webp`} alt="" />{x.name}</Link></li>)}</ul>}
          <div className="buy"><Stepper qty={qty} onChange={setQty} label={p.name} /><Btn solid onClick={() => add({ key: p.slug, slug: p.slug, qty }, fullName(p))}>Add To Cart</Btn></div>
          <Btn dark to={pack ? '/custom-box' : `/custom-box?add=${p.slug}`} className="wide">{pack ? 'Customize Your Pack' : 'Start A Custom Box With This'}</Btn>
          {p.warn && <p className="warn">{p.warn}</p>}
          <div className="arrows"><Link to={pathOf(prev)} aria-label={`Previous: ${prev.name}`}>←</Link><Link to={pathOf(next)} aria-label={`Next: ${next.name}`}>→</Link></div>
        </div>
      </section>
      <Heading a={pack ? 'What’s In' : 'More To'} b={pack ? 'The Tray' : 'Love'} />
      <div className="grid">{more.map((x, i) => <ProductCard key={x.slug} p={x} delay={i * 90} />)}</div>
    </div>
  )
}
export function CustomBox() {
  const [sp] = useSearchParams()
  const { add } = useCart()
  const [size, setSize] = useState(4)
  const [cat, setCat] = useState('all')
  const [sub, setSub] = useState(sp.get('plan') === 'subscribe')
  const [picks, setPicks] = useState(() => findProduct(sp.get('add')) ? [sp.get('add')] : [])
  const list = cat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat)
  const left = size - picks.length
  const resize = n => { setSize(n); setPicks(x => x.slice(0, n)) }
  const submit = () => {
    const sorted = [...picks].sort()
    add({ key: `box-${sub ? 's-' : ''}${sorted.join('.')}`, box: picks, sub, qty: 1 }, `Your box of ${size}`)
    setPicks([])
  }
  return (
    <div className="page">
      <Heading as="h1" a="Create The" b="Perfect Mix" />
      <p className="under">Build your own box with all your favorite flavors.</p>
      <Tabs all value={cat} onChange={setCat} />
      <div className="builder">
        <div className="picker">
          {list.map(p => {
            const n = picks.filter(s => s === p.slug).length
            return <button type="button" key={p.slug} className={`pick ${n ? 'on' : ''}`} disabled={!left} aria-label={`Add ${fullName(p)}${n ? `, ${n} in box` : ''}`} onClick={() => setPicks([...picks, p.slug])}><span className="card-img"><Photo p={p} />{n > 0 && <b key={n}>{n}</b>}</span><span>{p.name}<small>{catLabel(p.cat)}</small></span></button>
          })}
        </div>
        <aside className="box" aria-label="Your box">
          <div className="box-top"><h2>Your Box</h2><span aria-live="polite">{picks.length} of {size}</span></div>
          <div className="seg" role="group" aria-label="Box size">{[4, 6].map(n => <button type="button" key={n} aria-pressed={size === n} onClick={() => resize(n)}>{n} boxes</button>)}</div>
          <div className="slots">{Array.from({ length: size }, (_, i) => {
            const p = findProduct(picks[i])
            return p ? <button type="button" key={i + p.slug} className="slot full" aria-label={`Remove ${fullName(p)}`} onClick={() => setPicks(picks.filter((_, k) => k !== i))}><img src={`/img/${p.img}.webp`} alt="" /><i>×</i></button> : <span key={i} className="slot">{i + 1}</span>
          })}</div>
          <label className="check"><input type="checkbox" checked={sub} onChange={e => setSub(e.target.checked)} /><span>Subscribe &amp; Save 26%</span></label>
          <Btn solid className="wide" disabled={left > 0} onClick={submit}>{left ? `Pick ${left} More` : 'Add Box To Cart'}</Btn>
        </aside>
      </div>
    </div>
  )
}
export function Cart() {
  const { items, setQty, count } = useCart()
  const dlg = useRef()
  const rows = items.map(i => {
    if (i.box) return { ...i, name: `Custom Box Of ${i.box.length}`, to: '/custom-box', img: 'bundle', note: i.box.map(s => findProduct(s)).filter(Boolean).map(fullName).join(', ') + (i.sub ? '. Subscribe & Save 26%' : '') }
    const p = findProduct(i.slug) ?? findPack(i.slug)
    return p && { ...i, name: fullName(p), to: pathOf(p), img: p.img, note: p.kind ? `${p.boxes} boxes, ${p.save.toLowerCase()}` : catLabel(p.cat) }
  }).filter(Boolean)
  if (!rows.length) return <div className="page center"><Heading as="h1" a="Your Bowl" b="Is Empty" /><p className="under">Pick a flavor and fill it up.</p><Btn to="/flavors" solid>Shop Now</Btn></div>
  return (
    <div className="page">
      <Heading as="h1" a="In Your" b="Cart" />
      <div className="cart">
        <ul>{rows.map(r => (
          <li key={r.key}>
            <Link to={r.to} className={`thumb ${r.box ? 'box-thumb' : ''}`}><img src={`/img/${r.img}.webp`} alt="" /></Link>
            <div><Link to={r.to} className="row-name">{r.name}</Link><p>{r.note}</p><button type="button" className="remove" onClick={() => setQty(r.key, 0)}>Remove</button></div>
            <Stepper qty={r.qty} onChange={q => setQty(r.key, q)} label={r.name} />
          </li>))}
        </ul>
        <aside className="box">
          <div className="box-top"><h2>Summary</h2><span>{count} {count === 1 ? 'item' : 'items'}</span></div>
          <p>This is a concept design, so there are no prices and no real checkout.</p>
          <Btn solid className="wide" onClick={() => dlg.current.showModal()}>Checkout</Btn>
          <Btn dark to="/flavors" className="wide">Keep Shopping</Btn>
        </aside>
      </div>
      <dialog ref={dlg} onClick={e => e.target === dlg.current && dlg.current.close()} aria-labelledby="dlg-t">
        <h2 id="dlg-t"><span>That’s The</span> <span className="o">Last Bite</span></h2>
        <p>This redesign is a portfolio concept and stops here. No order was placed and no details were collected.</p>
        <Btn solid onClick={() => dlg.current.close()}>Back To Cart</Btn>
      </dialog>
    </div>
  )
}
export function Story() {
  return (
    <div className="page story">
      <Swirl />
      <Heading as="h1" a="More Flavor" b="Less Sugar" />
      <p className="under">The cereal you crave, with ingredients you'll feel good about.</p>
      <Reveal className="story-hero"><img src="/img/hero.webp" alt="Fruity and Frosted boxes with loops spilling out" /></Reveal>
      <div className="story-facts">{[['13g', 'Protein', '/flavors/fruity'], ['4g', 'Net carbs', '/flavors/cocoa'], ['0g', 'Sugar', '/flavors/frosted']].map(([n, l, to], i) => <Reveal key={l} delay={i * 90}><Link to={to}><b>{n}</b><span>{l}</span></Link></Reveal>)}</div>
      <p className="fine">Numbers as shown on the cereal boxes in this design.</p>
      <section className="concept" id="concept">
        <Heading a="About This" b="Concept" />
        <div><p>This is an unofficial redesign of the Magic Spoon website, made as a portfolio piece. It isn't client work, and it isn't affiliated with or endorsed by Magic Spoon.</p><p>The landing page came first. Every other page grows out of its curves, warm palette and oversized headings. Reviews are samples, and nothing on the site is for sale.</p><Btn to="/flavors" solid>Explore All</Btn></div>
      </section>
      <MixPanel />
    </div>
  )
}
export function Contact() {
  const { state } = useLocation()
  const [f, setF] = useState({ name: '', email: state?.email ?? '', msg: '' })
  const [done, setDone] = useState(false)
  useEffect(() => { if (state?.email) { setF(o => ({ ...o, email: state.email })); setDone(false) } }, [state])
  const on = k => e => setF({ ...f, [k]: e.target.value })
  return (
    <div className="page">
      <Heading as="h1" a="Come And" b="Say Hi" />
      <section className="contact">
        <img src="/img/peanut-cut.webp" alt="Peanut Butter box" />
        {done
          ? <div className="done" role="status"><h2>Looks Good, {f.name.split(' ')[0]}</h2><p>The form works, but this is a concept site, so your message was not sent or saved.</p><Btn solid onClick={() => { setDone(false); setF({ name: '', email: '', msg: '' }) }}>Write Another</Btn></div>
          : <form onSubmit={e => { e.preventDefault(); setDone(true) }}>
            <label>Name<input required value={f.name} onChange={on('name')} autoComplete="name" /></label>
            <label>Email<input required type="email" value={f.email} onChange={on('email')} autoComplete="email" placeholder="you@example.com" /></label>
            <label>Message<textarea required rows="4" value={f.msg} onChange={on('msg')} /></label>
            <button className="btn solid">Contact Us</button><small>Demo form. Messages are not sent.</small>
          </form>}
      </section>
    </div>
  )
}
export function NotFound() {
  return <div className="page center"><Heading as="h1" a="This Bowl" b="Is Empty" /><p className="under">We couldn't find that page.</p><div className="pack-cta"><Btn to="/" solid>Back Home</Btn><Btn to="/flavors" dark>Explore All</Btn></div></div>
}
