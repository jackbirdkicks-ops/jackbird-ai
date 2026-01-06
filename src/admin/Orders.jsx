import React from "react";

export default function Orders() {
  const orders = JSON.parse(localStorage.getItem("jb_orders") || "[]");

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Orders</h2>
      <div className="space-y-3">
        {orders.length === 0 && <div className="text-gray-500">No orders yet (demo).</div>}
        {orders.map((o, idx) => (
          <div key={idx} className="bg-white p-3 rounded-2xl shadow">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{o.id || 'ORD-'+(1000+idx)}</div>
                <div className="text-sm text-gray-500">Items: {o.items?.length || 0}</div>
              </div>
              <div className="text-right">
                <div className="font-bold">₹{o.total || 0}</div>
                <div className="text-sm text-gray-400">{o.status || "pending"}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
