import { useState, useEffect } from "react";

export default function SearchBar({ onResults }) {
  const [q, setQ] = useState("");
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load existing products once
  useEffect(() => {
    fetch("/affiliate-products.json")
      .then((res) => res.json())
      .then((data) => setAllProducts(data))
      .catch(() => setAllProducts([]));
  }, []);

  const handleSearch = async () => {
    if (!q.trim()) return;

    setLoading(true);

    // 1️⃣ First: search in existing products
    const localResults = allProducts.filter((p) =>
      p.title.toLowerCase().includes(q.toLowerCase())
    );

    if (localResults.length > 0) {
      onResults(localResults);
      setLoading(false);
      return;
    }

    // 2️⃣ If not found: ask backend to auto-add (from master list)
    try {
      const res = await fetch(
        `http://localhost:4000/api/search-add?q=${encodeURIComponent(q)}`
      );
      const data = await res.json();

      if (data?.product) {
        // update local cache
        setAllProducts((prev) => [data.product, ...prev]);
        onResults([data.product]);
      } else {
        onResults([]); // nothing found anywhere
      }
    } catch (err) {
      console.error("Search auto-add error:", err);
      onResults([]);
    }

    setLoading(false);
  };

  return (
    <div className="flex w-full">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search for products, brands and more…"
        className="flex-1 h-9 px-4 outline-none rounded-l"
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSearch();
        }}
      />
      <button
        onClick={handleSearch}
        className="bg-yellow-400 px-4 font-semibold rounded-r"
      >
        {loading ? "AI…" : "Search"}
      </button>
    </div>
  );
}
