import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import '@fontsource-variable/inter'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource/jetbrains-mono/latin-400.css'
import './styles.css'
import Home from './Home.jsx'
import { ConceptTag, FloatNav, Footer, Nav } from './Layout.jsx'
import { About, Business, Careers, Feature, Fraud, GetApp, Help, Legal, NotFound, Personal, PlansPage, Press, Security } from './pages.jsx'
import { FEATURES } from './data.js'

const T = { '/personal': 'Personal', '/business': 'Business', '/security': 'Security', '/plans': 'Plans', '/get-the-app': 'Get the app', '/help': 'Help centre', '/report-fraud': 'Report fraud', '/about': 'About', '/careers': 'Careers', '/press': 'Press', '/privacy': 'Privacy', '/terms': 'Terms', '/cookies': 'Cookies' }
function App() {
  const loc = useLocation(), type = useNavigationType()
  useEffect(() => {
    const f = FEATURES.find(x => loc.pathname === `/personal/${x.slug}`), t = f?.label ?? T[loc.pathname]
    document.title = `${t ? t + ' | ' : ''}nuvo | Concept banking site`
    if (loc.hash) { const id = setTimeout(() => document.getElementById(loc.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 60); return () => clearTimeout(id) }
    if (type === 'PUSH') window.scrollTo(0, 0)
  }, [loc.pathname, loc.hash, loc.key, type])
  const home = loc.pathname === '/'
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      {!home && <div className={`top-nav ${loc.pathname === '/get-the-app' ? 'on-sky' : ''}`}><Nav logo /></div>}
      <FloatNav />
      <main id="main" key={loc.pathname} className={home ? '' : 'inner'}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/personal" element={<Personal />} /><Route path="/personal/:slug" element={<Feature />} />
          <Route path="/business" element={<Business />} /><Route path="/security" element={<Security />} />
          <Route path="/plans" element={<PlansPage />} /><Route path="/get-the-app" element={<GetApp />} />
          <Route path="/help" element={<Help />} /><Route path="/report-fraud" element={<Fraud />} />
          <Route path="/about" element={<About />} /><Route path="/careers" element={<Careers />} /><Route path="/press" element={<Press />} />
          {['privacy', 'terms', 'cookies'].map(p => <Route key={p} path={`/${p}`} element={<Legal page={p} />} />)}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ConceptTag />
    </>
  )
}
createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>)
