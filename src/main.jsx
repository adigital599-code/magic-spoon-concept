import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/khand/latin-400.css'
import '@fontsource/khand/latin-600.css'
import '@fontsource/khand/latin-700.css'
import '@fontsource/jost/latin-400.css'
import '@fontsource/jost/latin-500.css'
import '@fontsource/jost/latin-600.css'
import '@fontsource/instrument-sans/latin-400.css'
import '@fontsource/instrument-sans/latin-700.css'
import './styles.css'
import App from './App.jsx'
import { CartProvider } from './cart.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter><CartProvider><App /></CartProvider></BrowserRouter>
)
