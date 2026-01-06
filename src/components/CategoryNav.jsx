import React from "react";

const categories = [
  { name: "Mobiles", icon: "📱" },
  { name: "Fashion", icon: "👗" },
  { name: "Electronics", icon: "💻" },
  { name: "TVs & Appliances", icon: "📺" },
  { name: "Home & Furniture", icon: "🛋️" },
  { name: "Beauty & Toys", icon: "🧸" },
  { name: "Grocery", icon: "🛒" },
  { name: "Travel", icon: "✈️" },
];

export default function CategoryNav() {
  return (
    <div className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between px-6 py-4">
        {categories.map((c) => (
          <div
            key={c.name}
            className="flex flex-col items-center text-sm cursor-pointer hover:text-[#2874f0]"
          >
            <div className="text-2xl">{c.icon}</div>
            <span className="font-medium">{c.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
