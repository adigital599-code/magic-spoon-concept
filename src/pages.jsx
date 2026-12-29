import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { FAQ, FEATURES, PLANS } from './data.js'
import { Btn, Cap, FreezeCard, PageRibbon, Phone, Reveal } from './ui.jsx'
import { Download, Faq, Plans, SecCards, TrustCopy, TrustPoints } from './Sections.jsx'

const Head = ({ cap, title, text, children }) => (
  <header className="page-head"><PageRibbon /><div className="grain" /><div className="ph-in"><Cap sky>{cap}</Cap><h1>{title}</h1><p>{text}</p>{children && <div className="acts">{children}</div>}</div></header>
)
const CTA = () => <section className="cta panel"><div className="grain" /><Reveal><h2>Money, made lighter.</h2><div className="acts"><Btn to="/get-the-app">Get the app</Btn><Btn light to="/plans">Compare plans</Btn></div></Reveal></section>

export function Personal() {
  return <><div className="sheet"><Head cap="Personal" title="One app for every money move" text="Spend, save, send, budget and invest from a single account built around how you actually live."><Btn to="/get-the-app">Get the app</Btn><Btn light to="/plans">See plans</Btn></Head>
    <div className="tiles">{FEATURES.map((f, i) => <Reveal key={f.slug} delay={(i % 2) * 90} className={`tile ${f.bg}`}><Link to={`/personal/${f.slug}`}><div><Cap sky={f.bg !== 'sky'}>{f.label}</Cap><h2>{f.title}</h2><span className="go">Take a look</span></div><Phone i={i} /></Link></Reveal>)}</div></div><CTA /></>
}
export function Feature() {
  const { slug } = useParams(), i = FEATURES.findIndex(f => f.slug === slug)
  if (i < 0) return <NotFound />
  const f = FEATURES[i], next = FEATURES[(i + 1) % 7], prev = FEATURES[(i + 6) % 7]
  return <div key={slug}><div className="sheet feature">
    <div className="grain" />
    <div className="f-l"><Cap sky>{f.label}</Cap><h1>{f.title}</h1><div className="acts"><Btn to="/get-the-app">Get the app</Btn></div></div>
    <Phone i={i} className="big" />
    <div className="f-r"><div><b>{f.t1}</b><p>{f.d1}</p></div><div><b>{f.t2}</b><p>{f.d2}</p></div>{slug === 'investing' && <p className="small">Capital at risk. Investments can go down as well as up.</p>}</div>
    <nav className="pn" aria-label="More features"><Link to={`/personal/${prev.slug}`}><small>Previous</small>{prev.label}</Link><Link to={`/personal/${next.slug}`}><small>Next</small>{next.label}</Link></nav>
  </div><CTA /></div>
}
const Row = ({ a, b, c }) => <li><span>{a}<small>{b}</small></span><b>{c}</b></li>
const BIZ = [
  ['account', 'Business account', 'One balance for the whole business', 'Keep income, bills and tax money in separate pots, in the same account.', 'sky', <><span className="mono">BUSINESS BALANCE</span><b className="big">$48,210.00</b><ul><Row a="Tax pot" b="20% of every invoice" c="$9,642" /><Row a="Payroll" b="Due Friday" c="$12,400" /><Row a="Everyday" b="Ready to spend" c="$26,168" /></ul></>],
  ['payments', 'Payments', 'Send an invoice, see it land', 'Create a payment link, share it and know the moment a client has paid.', 'white', <><span className="mono">INVOICE 0042</span><b className="big">$1,850.00</b><ul><Row a="Brand design" b="Fixed price" c="$1,500" /><Row a="Extra icons" b="7 at $50" c="$350" /></ul><div className="pair"><span>Copy link</span><span>Send</span></div></>],
  ['expenses', 'Expenses', 'Team cards without the receipts pile', 'Give each person a card and a limit. Spending is sorted as it happens.', 'dark', <><span className="mono">TEAM CARDS</span><b className="big">3 active</b><ul><Row a="Omar" b="Travel · limit $800" c="$312" /><Row a="Lina" b="Software · limit $400" c="$268" /><Row a="Ali" b="Studio · limit $250" c="$91" /></ul></>],
]
export function Business() {
  return <><div className="sheet"><Head cap="Business" title="Run the business, not the banking" text="An account, payments and team cards that share one view, so the numbers are never a surprise."><Btn to="/get-the-app">Get the app</Btn></Head>
    <div className="biz">{BIZ.map(([id, cap, t, d, tone, ui], i) => <section key={id} id={id} className={i % 2 ? 'flip' : ''}><Reveal><Cap sky>{cap}</Cap><h2>{t}</h2><p>{d}</p></Reveal><Reveal delay={120} className="biz-ui"><i className="back" /><div className={`sheet-card ${tone}`}>{ui}</div></Reveal></section>)}</div>
    <p className="small pad">Sample figures for the design.</p></div><CTA /></>
}
export function Security() {
  return <><div className="sheet"><Head cap="Trust & security" title="Safe by design, not by chance" text="Your balance is held with [PARTNER BANK] and protected up to [AMOUNT]. Every login and payment is encrypted."><Btn to="/report-fraud">Report fraud</Btn></Head>
    <div className="sec-grid">{[['sky', 'face'], ['white', 'watch'], ['stone', 'lock'], ['dark', 'amount']].map(([c, k], i) => <Reveal key={k} delay={i * 80} className={`sec-card ${c}`}>{SecCards[k]}</Reveal>)}</div>
    <div className="split"><Reveal><h2>Freeze it before you find it</h2><p>Lost your card? One tap blocks every payment. Find it in your coat? One tap brings it back.</p><TrustPoints /></Reveal><Reveal delay={120}><FreezeCard /></Reveal></div></div><CTA /></>
}
export function PlansPage() {
  const rows = PLANS.flatMap((p, i) => p.perks.filter(x => !x.startsWith('Everything')).map(x => [x, i]))
  return <><Plans h1 /><section className="compare panel"><div className="grain" /><h2>Side by side</h2><div className="scroll" tabIndex="0" role="region" aria-label="Plan comparison"><table><thead><tr><th scope="col">What you get</th>{PLANS.map(p => <th scope="col" key={p.name}>{p.name}<small>{p.m === '$0' ? 'Free' : `${p.m} / month`}</small></th>)}</tr></thead><tbody>{rows.map(([x, from]) => <tr key={x}><th scope="row">{x}</th>{PLANS.map((p, i) => <td key={p.name}>{i >= from ? <i className="yes" role="img" aria-label="Included" /> : <span aria-label="Not included">–</span>}</td>)}</tr>)}</tbody></table></div></section><CTA /></>
}
export function GetApp() {
  const [sp] = useSearchParams(), p = PLANS.find(x => x.name.toLowerCase() === sp.get('plan'))
  return <><Download h1 plan={p?.name} /></>
}
export function Help() {
  const [open, set] = useState(null)
  return <><Faq h1 /><section className="answers panel"><div className="grain" /><h2>Quick answers</h2><div>{FAQ.map(([q, a], i) => <div key={q} className={open === i ? 'on' : ''}><button type="button" aria-expanded={open === i} onClick={() => set(open === i ? null : i)}>{q}<i /></button><div className="ans" inert={open !== i}><p>{a}</p></div></div>)}</div></section></>
}
export function Fraud() {
  return <><div className="sheet"><Head cap="Report fraud" title="Something looks wrong?" text="Three steps, in this order. The first one takes a second." />
    <div className="steps">{[['Freeze the card', 'It blocks new payments straight away. You can undo it any time.'], ['Check recent payments', 'Mark anything you don’t recognise, even small amounts.'], ['Talk to a person', 'Open support in the app. A real person picks it up around the clock.']].map(([t, d], i) => <Reveal key={t} delay={i * 80}><span className="mono">STEP 0{i + 1}</span><b>{t}</b><p>{d}</p></Reveal>)}</div>
    <div className="split"><Reveal><h2>Practise the first step</h2><p>nuvo is a concept brand, so there is nothing to report here. If this happened with your real bank, call the number on the back of your card.</p></Reveal><Reveal delay={120}><FreezeCard /></Reveal></div></div><CTA /></>
}
export function About() {
  return <><div className="sheet"><Head cap="About" title="A bank that only exists on screen" text="nuvo is a concept brand: a name, a logo, an app and a website, designed together as a portfolio piece."><Btn to="/press">See the brand</Btn></Head>
    <div className="split"><Reveal><h2>One idea, carried everywhere</h2></Reveal><Reveal delay={100}><p>Cards stack, fan out and turn into the phone. The blue ribbon ties the pages together. Every fee is shown up front, and so is the fact that none of this is a real bank.</p><p>Prices, reviews and figures are samples. Anything in [brackets] is a detail a real company would fill in.</p></Reveal></div></div><CTA /></>
}
export function Careers() {
  return <><div className="sheet"><Head cap="Careers" title="No desks to fill, yet" text="nuvo is a concept brand, so there are no open roles. If it were hiring, this is where they would live."><Btn to="/about">About the concept</Btn></Head></div><CTA /></>
}
const COLORS = [['Olive black', '#1D1F11'], ['Sky', '#AAD1EE'], ['Off-white', '#F5F4ED'], ['Stone', '#DAD9D2'], ['Olive', '#373710']]
export function Press() {
  const [ok, set] = useState('')
  const copy = async c => { try { await navigator.clipboard.writeText(c); set(c) } catch { set('') } }
  return <><div className="sheet"><Head cap="Press" title="The brand, ready to use" text="Logo, colours and type behind the nuvo concept."><a className="btn" href="/img/nuvo-mark.svg" download="nuvo-mark.svg">Download logo</a></Head>
    <div className="swatches">{COLORS.map(([n, c], i) => <button type="button" key={c} onClick={() => copy(c)} style={{ background: c, color: i === 0 || i === 4 ? '#F5F4ED' : '#1D1F11' }}><b>{n}</b><span className="mono">{ok === c ? 'Copied' : c}</span></button>)}</div>
    <div className="types"><Reveal><span className="mono">BRICOLAGE GROTESQUE</span><h2>Headlines</h2></Reveal><Reveal delay={90}><span className="mono">INTER</span><b>Everything else</b></Reveal></div></div><CTA /></>
}
const LEGAL = {
  privacy: ['Privacy', 'We don’t collect anything', ['This is a portfolio website for a concept brand. There are no accounts and no forms that send data.', 'Questions typed into the support chat stay in your browser and disappear when you leave the page.', 'The site is hosted on Vercel, which may keep standard server logs such as IP address and browser type.']],
  terms: ['Terms', 'Look around, borrow ideas', ['nuvo is not a bank and offers no financial services, products or advice.', 'Prices, balances, reviews and names are samples made for the design.', 'Text in [brackets] marks details a real company would need to provide.']],
  cookies: ['Cookies', 'No cookies in this jar', ['The site sets no tracking or advertising cookies.', 'If you hide the concept note, your browser remembers that until you close the tab.']],
}
export function Legal({ page }) {
  const [cap, t, ps] = LEGAL[page]
  return <div className="sheet"><Head cap={cap} title={t} text={ps[0]} /><div className="legal-body">{ps.slice(1).map(x => <p key={x}>{x}</p>)}</div></div>
}
export function NotFound() {
  return <div className="sheet"><Head cap="404" title="This page has been spent" text="We couldn’t find what you were looking for."><Btn to="/">Back home</Btn><Btn light to="/help">Get help</Btn></Head></div>
}
