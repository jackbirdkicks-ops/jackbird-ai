import React from "react";
import { useOrders } from "../context/OrderContext";

export default function Orders() {
  const { orders } = useOrders();

  if (orders.length === 0) {
    return (
      <div className="max-w-4xl mx-auto mt-10 bg-white p-10 rounded shadow text-center">
        <h2 className="text-xl font-semibold">No orders yet</h2>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-6 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-6">My Orders</h2>

      {orders.map((order) => (
        <div key={order.id} className="border-b pb-4 mb-4">
          <div className="flex justify-between mb-2">
            <span className="font-medium">Order #{order.id}</span>
            <span className="text-sm text-gray-500">{order.date}</span>
          </div>

          <div className="text-sm mb-2">
            Status:{" "}
            <span className="text-green-600 font-medium">
              {order.status}
            </span>
          </div>

          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between text-sm text-gray-700"
            >
              <span>
                {item.title} × {item.qty}
              </span>
              <span>₹{item.price * item.qty}</span>
            </div>
          ))}

          <div className="flex justify-between font-semibold mt-3">
            <span>Total</span>
            <span>₹{order.total}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
