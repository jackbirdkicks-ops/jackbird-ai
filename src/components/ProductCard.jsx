import React from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ p }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white shadow rounded-xl p-4 hover:shadow-lg transition">
      <img src={p.image} className="h-40 w-full object-contain mb-3" alt={p.title} />

      <h2 className="font-semibold mb-1">{p.title}</h2>

      <p className="text-lg font-bold text-gray-900">
        ₹{p.price}
        <span className="line-through ml-2 text-gray-500 text-sm">
          ₹{p.oldPrice}
        </span>
      </p>

      <button
        onClick={() => addToCart(p)}
        className="w-full bg-blue-600 text-white py-2 rounded-lg mt-3 hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </div>
  );
}
