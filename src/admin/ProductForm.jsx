import React, { useState, useEffect } from "react";

export default function ProductForm({ initial = {}, onSave }) {
  const [form, setForm] = useState({
    title: "",
    price: 0,
    mrp: 0,
    stock: 0,
    category: "General",
    img: "",
    desc: "",
    ...initial
  });

  useEffect(() => {
    setForm(f => ({ ...f, ...initial }));
  }, [initial]);

  function handleImage(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm(prev => ({ ...prev, img: reader.result }));
    reader.readAsDataURL(file);
  }

  function submit(e) {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price) || 0, mrp: Number(form.mrp) || Number(form.price) || 0, stock: Number(form.stock) || 0 };
    onSave(payload);
  }

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded-2xl shadow max-w-xl">
      <div className="grid grid-cols-1 gap-3">
        <input required placeholder="Product title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="px-3 py-2 border rounded" />
        <div className="grid grid-cols-2 gap-2">
          <input type="number" placeholder="Price" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="px-3 py-2 border rounded" />
          <input type="number" placeholder="MRP" value={form.mrp} onChange={e => setForm({...form, mrp: e.target.value})} className="px-3 py-2 border rounded" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <input type="number" placeholder="Stock" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} className="px-3 py-2 border rounded" />
          <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="px-3 py-2 border rounded">
            <option>General</option>
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Home</option>
            <option>Kids</option>
            <option>Grocery</option>
          </select>
        </div>

        <input type="file" accept="image/*" onChange={handleImage} />
        {form.img && <div className="h-40 w-full rounded overflow-hidden"><img src={form.img} alt="preview" className="object-cover h-full w-full" /></div>}

        <textarea placeholder="Short description" value={form.desc} onChange={e => setForm({...form, desc: e.target.value})} className="px-3 py-2 border rounded" />

        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => onSave(form)} className="px-4 py-2 bg-indigo-600 text-white rounded">Save</button>
        </div>
      </div>
    </form>
  );
}
