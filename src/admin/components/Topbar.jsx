import React from "react";

export default function Topbar() {
  return (
    <header className="w-full bg-white border-b p-4 flex justify-between">
      <h1 className="font-semibold text-lg">Admin Dashboard</h1>
      <button className="px-3 py-1 bg-red-600 text-white rounded">Logout</button>
    </header>
  );
}
