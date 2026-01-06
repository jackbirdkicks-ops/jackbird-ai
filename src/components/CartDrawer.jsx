import React, { useState } from "react";

export default function CartDrawer({ cart, getProduct, updateCart, clearCart }) {
  const [open, setOpen] = useState(false);
  const items = cart.map(c => ({ ...c, product: getProduct(c.productId) }));
  const total = items.reduce((s, it) => s + (it.product.price || 0) * it.qty, 0);

  return (
    <>
      <button onClick={() => setOpen(o=>!o)} className="fixed right-6 bottom-6 bg-indigo-600 text-white px-4 py-2 rounded-full shadow-lg z-40">
        Cart ({cart.reduce((s,i)=>s+i.qty,0)})
      </button>

      <div className={`fixed right-6 bottom-20 w-96 bg-white rounded-2xl p-4 shadow-lg transition-transform z-40 ${open ? "translate-y-0" : "translate-y-8 opacity-0 pointer-events-none"}`}>
        <h3 className="font-semibold">Cart</h3>
        <div className="mt-3 space-y-3 max-h-56 overflow-auto">
          {items.length === 0 && <div className="text-sm text-gray-500">Your cart is empty</div>}
          {items.map(it => (
            <div key={it.productId} className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden">
                {it.product.img ? <img src={it.product.img} alt="" className="w-full h-full object-cover" /> : null}
              </div>
              <div className="flex-1">
                <div className="font-medium">{it.product.title}</div>
                <div className="text-sm text-gray-500">₹{it.product.price} × {it.qty}</div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => updateCart(it.productId, it.qty - 1)} className="px-2 py-1 border rounded">-</button>
                <div className="px-2">{it.qty}</div>
                <button onClick={() => updateCart(it.productId, it.qty + 1)} className="px-2 py-1 border rounded">+</button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-between items-center">
          <div className="font-semibold">Total: ₹{total}</div>
          <div className="flex gap-2">
            <button onClick={clearCart} className="px-3 py-2 border rounded-md">Clear</button>
            <button onClick={() => alert('Demo checkout — integrate payment & backend to proceed')} className="px-3 py-2 bg-indigo-600 text-white rounded-md">Checkout</button>
          </div>
        </div>
      </div>
    </>
  );
}
