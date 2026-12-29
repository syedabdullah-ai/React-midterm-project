import { createContext, useContext, useEffect, useState } from 'react';
import { productById } from './catalog';

const CartContext = createContext(null);
const STORAGE_KEY = 'abdullah-express-demo-cart-v1';
const MAX_QUANTITY = 99;

export function readCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return Object.fromEntries(Object.entries(parsed).filter(([id, quantity]) =>
      productById(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= MAX_QUANTITY));
  } catch {
    return {};
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readCart);
  const [announcement, setAnnouncement] = useState('');
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch { /* browser storage may be blocked */ }
  }, [cart]);
  function add(id) {
    if (!productById(id)) return;
    setCart(previous => ({ ...previous, [id]: Math.min(MAX_QUANTITY, (previous[id] || 0) + 1) }));
    setAnnouncement(productById(id).name + ' added to your demo cart.');
  }
  function update(id, quantity) {
    if (!productById(id) || !Number.isInteger(quantity)) return;
    setCart(previous => {
      const next = { ...previous };
      if (quantity < 1) delete next[id];
      else next[id] = Math.min(MAX_QUANTITY, quantity);
      return next;
    });
  }
  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  return <CartContext.Provider value={{ cart, add, update, count }}>
    <div className="shop-sr-only" role="status">{announcement}</div>
    {children}
  </CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
