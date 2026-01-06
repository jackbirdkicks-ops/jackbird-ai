import React, { useMemo } from "react";

function statCards(stats) {
  return [
    { title: "Total Products", value: stats.products },
    { title: "Total Orders", value: stats.orders },
    { title: "Total Sellers", value: stats.sellers },
    { title: "Revenue (demo)", value: `₹${stats.revenue}` },
  ];
}

export default function Dashboard() {
  // gather demo stats from localStorage
  const stats = useMemo(() => {
    const products = JSON.parse(localStorage.getItem("jb_products") || "[]");
    const orders = JSON.parse(localStorage.getItem("jb_orders") || "[]");
    const sellers = JSON.parse(localStorage.getItem("jb_sellers") || "[]");
    const revenue = orders.reduce((s,o)=> s + (o.total||0), 0);
    return { products: products.length, orders: orders.length, sellers: sellers.length, revenue };
  }, []);

  const cards = statCards(stats);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {cards.map(c => (
          <div key={c.title} className="p-4 bg-white rounded-2xl shadow">
            <div className="text-sm text-gray-500">{c.title}</div>
            <div className="text-2xl font-bold mt-2">{c.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 p-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl shadow">
          <h2 className="text-2xl font-bold">Overview</h2>
          <p className="mt-2 text-sm opacity-90">Quick glance at marketplace health. Use Products tab to manage listings.</p>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow">
          <h3 className="font-semibold">Recent Orders (demo)</h3>
          <div className="mt-4 space-y-3">
            { (JSON.parse(localStorage.getItem("jb_orders") || "[]")).slice(-3).reverse().map((o, idx) => (
              <div key={idx} className="p-3 bg-gray-50 rounded">{o.id || 'ORD-'+(1000+idx)} • ₹{o.total || 0}</div>
            )) }
            { (JSON.parse(localStorage.getItem("jb_orders") || "[]")).length === 0 && <div className="text-sm text-gray-400">No orders yet</div> }
          </div>
        </div>
      </div>
    </div>
  );
}
