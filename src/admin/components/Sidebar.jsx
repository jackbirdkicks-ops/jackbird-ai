import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const loc = useLocation();

  return (
    <aside className="w-64 bg-gray-100 border-r min-h-screen p-4">
      <h2 className="text-xl font-bold mb-4">Admin Panel</h2>

      <nav className="space-y-2">
        <Link
          to="/admin/dashboard"
          className={`block px-3 py-2 rounded ${loc.pathname.includes("dashboard") ? "bg-white shadow" : "hover:bg-white"}`}
        >
          Dashboard
        </Link>

        <Link
          to="/admin/products"
          className={`block px-3 py-2 rounded ${loc.pathname.includes("products") ? "bg-white shadow" : "hover:bg-white"}`}
        >
          Products
        </Link>

        <Link
          to="/admin/orders"
          className={`block px-3 py-2 rounded ${loc.pathname.includes("orders") ? "bg-white shadow" : "hover:bg-white"}`}
        >
          Orders
        </Link>
      </nav>
    </aside>
  );
}
