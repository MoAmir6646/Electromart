import { createContext, useState, useEffect } from 'react';
import * as cartService from '../../services/cartService';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const fetchCart = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      const localCart = localStorage.getItem('cart');
      setCartItems(localCart ? JSON.parse(localCart) : []);
      return;
    }
    setLoading(true);
    try {
      const res = await cartService.getCart();
      setCartItems(res.data);
    } catch {
      const localCart = localStorage.getItem('cart');
      setCartItems(localCart ? JSON.parse(localCart) : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCart(); }, []);

  const addToCart = async (product, quantity = 1) => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const res = await cartService.addToCart(product._id, quantity);
        setCartItems(res.data);
        return;
      } catch { /* fall through to local */ }
    }
    const localCart = [...cartItems];
    const existing = localCart.find((item) => item._id === product._id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      localCart.push({ ...product, quantity });
    }
    localStorage.setItem('cart', JSON.stringify(localCart));
    setCartItems(localCart);
  };

  const removeFromCart = async (itemId) => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const res = await cartService.removeFromCart(itemId);
        setCartItems(res.data);
        return;
      } catch { /* fall through */ }
    }
    const localCart = cartItems.filter((item) => item._id !== itemId);
    localStorage.setItem('cart', JSON.stringify(localCart));
    setCartItems(localCart);
  };

  const updateQuantity = async (itemId, quantity) => {
    if (quantity < 1) return removeFromCart(itemId);
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const res = await cartService.updateCartItem(itemId, quantity);
        setCartItems(res.data);
        return;
      } catch { /* fall through */ }
    }
    const localCart = cartItems.map((item) =>
      item._id === itemId ? { ...item, quantity } : item
    );
    localStorage.setItem('cart', JSON.stringify(localCart));
    setCartItems(localCart);
  };

  const clearCart = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try { await cartService.clearCart(); } catch { /* ignore */ }
    }
    localStorage.removeItem('cart');
    setCartItems([]);
  };

  return (
    <CartContext.Provider value={{ cartItems, cartCount, cartTotal, loading, addToCart, removeFromCart, updateQuantity, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};