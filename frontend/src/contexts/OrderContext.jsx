import React, { createContext, useContext, useState, useEffect } from "react";
import { useSocketEvent } from "../hooks/useSocket";

const OrderContext = createContext(undefined);

export function OrderProvider({ children }) {

  const [orders, setOrders] = useState([]);

  const [activeToken, setActiveTokenState] = useState(null);

  const [orderHistory, setOrderHistory] = useState([]);

  /* -----------------------------
     Load token from localStorage
  ------------------------------ */

  useEffect(() => {

    const storedToken = localStorage.getItem("activeToken");

    if (storedToken) {
      setActiveTokenState(JSON.parse(storedToken));
    }

  }, []);

  /* -----------------------------
     Persist token
  ------------------------------ */

  const setActiveToken = (token) => {

    setActiveTokenState(token);

    if (token) {
      localStorage.setItem("activeToken", JSON.stringify(token));
    } else {
      localStorage.removeItem("activeToken");
    }

  };

  /* -----------------------------
     When a new order is created
  ------------------------------ */

  useSocketEvent("orderCreated", (order) => {

    setOrders((prev) => [order, ...prev]);

    setActiveToken(order);

  });

  /* -----------------------------
     Admin deletes order
  ------------------------------ */

  useSocketEvent("orderDeleted", (data) => {

    setOrders((prev) => prev.filter((o) => o.id !== data.id));

    if (activeToken?.id === data.id) {
      setActiveToken(null);
    }

  });

  /* -----------------------------
     Admin collects token
  ------------------------------ */

  useSocketEvent("tokenCollected", (data) => {

    setOrders((prev) =>
      prev.map((o) =>
        o.id === data.id ? { ...o, status: "collected" } : o
      )
    );

    if (activeToken?.id === data.id) {
      setActiveToken(null);
    }

  });

  return (
    <OrderContext.Provider
      value={{
        orders,
        setOrders,
        activeToken,
        setActiveToken,
        orderHistory,
        setOrderHistory,
      }}
    >
      {children}
    </OrderContext.Provider>
  );

}

export function useOrders() {

  const context = useContext(OrderContext);

  if (!context) {
    throw new Error("useOrders must be used within OrderProvider");
  }

  return context;

}