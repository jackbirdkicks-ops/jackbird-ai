import React from "react";
import { Link } from "react-router-dom";

const deals = [
  {
    id: 1,
    title: "Best Mobile Deals",
    image: "/products/wireless-earbuds.png",
    discount: "Up to 60% Off",
  },
  {
    id: 2,
    title: "Fashion Top Picks",
    image: "/products/graphic-tshirt.png",
    discount: "From ₹199",
  },
  {
    id: 3,
    title: "Kitchen Essentials",
    image: "/products/silicon-kitchen-set.png",
    discount: "Up to 70% Off",
  },
  {
    id: 4,
    title: "Kids Toys",
    image: "/products/kids-toy-pack.png",
    discount: "From ₹149",
  },
];

export default function DealsSection() {
  return (
    <div className="bg-white shadow rounded p-4 mt-4">

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Deals of the Day</h2>

        {/* VIEW ALL → Products page */}
        <Link
          to="/products"
          className="text-blue-600 font-semibold hover:underline"
        >
          VIEW ALL
        </Link>
      </div>

      {/* PRODUCTS */}
      <div className="flex gap-6 overflow-x-auto pb-4">
        {deals.map(item => (
          <Link
            key={item.id}
            to={`/product/${item.id}`}
            className="min-w-[180px] bg-white p-3 border rounded hover:shadow"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-32 object-contain mx-auto mb-2"
            />

            <div className="font-medium text-center">
              {item.title}
            </div>

            <div className="text-green-600 text-sm font-semibold text-center">
              {item.discount}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
