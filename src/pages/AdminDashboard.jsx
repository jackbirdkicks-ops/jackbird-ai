import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:4000/api/dashboard")
      .then(res => res.json())
      .then(setData)
      .catch(() => setData(null));
  }, []);

  if (!data) return <div className="p-6">Loading dashboard…</div>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">📊 Jackbird Admin Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card title="Products" value={data.products} />
        <Card title="Total Clicks" value={data.clicks} />
        <Card title="Health" value={data.health} />
        <Card title="Last Update" value={new Date(data.updatedAt).toLocaleString()} />
      </div>

      <h2 className="font-semibold mb-2">🔥 Top Clicked Products</h2>
      <ul className="bg-white rounded shadow divide-y">
        {data.topProducts.map((t, i) => (
          <li key={i} className="p-3 flex justify-between">
            <span className="text-sm">{t.key}</span>
            <span className="font-semibold">{t.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white rounded shadow p-4 text-center">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-xl font-bold">{value}</div>
    </div>
  );
}
