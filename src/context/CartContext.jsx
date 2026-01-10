import React, { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext({
  cart: [],
  addToCart: () => { },
  updateQuantity: () => { },
  removeFromCart: () => { },
  clearCart: () => { }
});

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('donut_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('donut_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (donut) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === donut.id);
      if (exists) {
        return prev.map(item => item.id === donut.id ? { ...item, cantidad: item.cantidad + 1 } : item);
      }
      return [...prev, { ...donut, cantidad: 1 }];
    });
  };

  const updateQuantity = (id, amount) => {
    setCart(prev => prev.map(item =>
      item.id === id ? { ...item, cantidad: Math.max(1, item.cantidad + amount) } : item
    ));
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('donut_cart');
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);