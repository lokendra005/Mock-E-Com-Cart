import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext({ cart: { items: [], total: 0 }, setCart: () => {} });

export function CartProvider({ children }) {
  const [cart, setCart] = useState({ items: [], total: 0 });
  return (
    <CartContext.Provider value={{ cart, setCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}


