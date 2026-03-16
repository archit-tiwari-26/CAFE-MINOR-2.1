import React, { createContext, useContext, useState, useCallback } from "react";
import { useSocketEvent } from "../hooks/useSocket";

const MenuContext = createContext(undefined);

export function MenuProvider({ children }) {
  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState([]);

  // Socket listeners for real-time menu updates

  useSocketEvent("stockUpdated", (data) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === data.id ? { ...item, stock: data.stock } : item
      )
    );
  });

  useSocketEvent("priceUpdated", (data) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === data.id ? { ...item, price: data.price } : item
      )
    );
  });

  useSocketEvent("discountActivated", (data) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === data.id ? { ...item, discount: data.discount } : item
      )
    );
  });

  const addToCart = useCallback((item) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItem.id === item.id);

      if (existing) {
        return prev.map((c) =>
          c.menuItem.id === item.id
            ? { ...c, quantity: c.quantity + 1 }
            : c
        );
      }

      return [...prev, { menuItem: item, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((itemId) => {
    setCart((prev) => prev.filter((c) => c.menuItem.id !== itemId));
  }, []);

  const updateCartQuantity = useCallback((itemId, quantity) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((c) => c.menuItem.id !== itemId));
      return;
    }

    setCart((prev) =>
      prev.map((c) =>
        c.menuItem.id === itemId ? { ...c, quantity } : c
      )
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartTotal = cart.reduce((sum, c) => {
    const price = c.menuItem.discount
      ? c.menuItem.price * (1 - c.menuItem.discount / 100)
      : c.menuItem.price;

    return sum + price * c.quantity;
  }, 0);

  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);

  return (
    <MenuContext.Provider
      value={{
        menuItems,
        setMenuItems,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
}

export function useMenu() {
  const context = useContext(MenuContext);

  if (!context) {
    throw new Error("useMenu must be used within MenuProvider");
  }

  return context;
}