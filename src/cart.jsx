import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

const Ctx = createContext(null)
export const useCart = () => useContext(Ctx)
const KEY = 'ms-concept-cart'
// The Figma header shows one item in the cart, so a first visit starts with one box.
const FIRST = [{ key: 'fruity', slug: 'fruity', qty: 1 }]
const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : FIRST } catch { return FIRST } }

export function CartProvider({ children }) {
  const [items, setItems] = useState(load)
  const [toast, setToast] = useState(null)
  const timer = useRef()
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(items)) } catch { /* private mode */ } }, [items])
  const add = useCallback((item, label) => {
    setItems(old => {
      const hit = old.find(i => i.key === item.key)
      return hit ? old.map(i => i === hit ? { ...i, qty: Math.min(99, i.qty + item.qty) } : i) : [...old, item]
    })
    setToast(label)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(null), 3200)
  }, [])
  const setQty = (key, qty) => setItems(old => qty < 1 ? old.filter(i => i.key !== key) : old.map(i => i.key === key ? { ...i, qty: Math.min(99, qty) } : i))
  const count = items.reduce((n, i) => n + i.qty, 0)
  return <Ctx.Provider value={{ items, add, setQty, count, toast, closeToast: () => setToast(null) }}>{children}</Ctx.Provider>
}
