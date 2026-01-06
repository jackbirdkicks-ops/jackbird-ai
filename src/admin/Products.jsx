import React, { useEffect, useState } from "react";
import ProductForm from "./ProductForm";
import { Link, Routes, Route, useNavigate } from "react-router-dom";

function readProducts() {
  try { return JSON.parse(localStorage.getItem("jb_products") || "[]"); } catch { return []; }
}

export default function Products() {
  const [products, setProducts] = useState(() => readProducts());
  const [editing, setEditing] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("jb_products", JSON.stringify(products));
  }, [products]);

  function handleAdd(p) {
    setProducts(prev => [{ ...p, id: "p"+Date.now() }, ...prev]);
  }
  function handleUpdate(id, payload) {
    setProducts(prev => prev.map(x => x.id === id ? { ...x, ...payload } : x));
  }
  function handleDelete(id) {
    if (!confirm("Delete product?")) return;
    setProducts(prev => prev.filter(x => x.id !== id));
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Products</h2>
        <div className="flex gap-2">
          <button onClick={() => navigate("add")} className="px-3 py-2 bg-indigo-600 text-white rounded">Add Product</button>
        </div>
      </div>

      <Routes>
        <Route path="/" element={
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {products.map(p => (
              <div key={p.id} className="bg-white rounded-2xl p-4 shadow">
                <div className="h-40 bg-gray-100 rounded overflow-hidden flex items-center justify-center">
                  {p.img ? <img src={p.img} alt={p.title} className="object-cover h-full w-full" /> : <div className="text-gray-400">No Image</div>}
                </div>
                <h3 className="mt-3 font-semibold">{p.title}</h3>
                <div className="text-sm text-gray-500">₹{p.price} • {p.category}</div>
                <div className="mt-3 flex gap-2">
                  <button onClick={() => { setEditing(p); navigate("edit"); }} className="px-3 py-1 border rounded">Edit</button>
                  <button onClick={() => handleDelete(p.id)} className="px-3 py-1 text-red-600 border rounded">Delete</button>
                </div>
              </div>
            ))}
            {products.length === 0 && <div className="text-gray-500">No products yet. Add one!</div>}
          </div>
        } />

        <Route path="add" element={<ProductForm onSave={(payload) => { handleAdd(payload); navigate("/admin/products"); }} />} />
        <Route path="edit" element={<ProductForm initial={editing || {}} onSave={(payload) => { handleUpdate(editing.id, payload); navigate("/admin/products"); }} />} />
      </Routes>
    </div>
  );
}
