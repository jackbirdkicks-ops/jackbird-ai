import React, { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./Dashboard";
import Products from "./Products";
import Orders from "./Orders";

export default function Admin() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(s => !s)} />
      <div className="flex-1 flex flex-col">
        <Topbar onLogout={() => { localStorage.removeItem("jb_admin_auth"); navigate("/"); }} />
        <main className="p-6">
          <div className="max-w-[1200px] mx-auto">
            <Routes>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="products/*" element={<Products />} />
              <Route path="orders" element={<Orders />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}
