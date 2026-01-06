import { createContext, useContext, useEffect, useState } from "react";

const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);

  // Load orders
  useEffect(() => {
    const saved = localStorage.getItem("jackbird_orders");
    if (saved) {
      setOrders(JSON.parse(saved));
    }
  }, []);

  // Save orders
  useEffect(() => {
    localStorage.setItem("jackbird_orders", JSON.stringify(orders));
  }, [orders]);

  const placeOrder = (order) => {
    setOrders((prev) => [
      {
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        status: "Placed",
        ...order,
      },
      ...prev,
    ]);
  };

  return (
    <OrderContext.Provider value={{ orders, placeOrder }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  return useContext(OrderContext);
}
