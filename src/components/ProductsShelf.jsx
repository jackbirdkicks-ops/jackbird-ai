import React from "react";
import ProductCard from "./ProductCard";

export default function ProductsShelf({ title, products }) {
  return (
    <section className="bg-white rounded-lg p-4 shadow mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">{title}</h2>
        <button className="text-blue-600 font-medium">VIEW ALL</button>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-2">
        {products.map((p) => (
          <div key={p.id} className="min-w-[220px]">
            <ProductCard p={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
