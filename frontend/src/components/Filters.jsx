import { useState, useEffect } from "react";

export default function Filters({ onChange, initial }) {
  const [q, setQ] = useState(initial.q || "");
  const [rating, setRating] = useState(initial.rating || "");
  const [inStock, setInStock] = useState(initial.inStock || "");
  const [minPrice, setMinPrice] = useState(initial.minPrice || "");
  const [maxPrice, setMaxPrice] = useState(initial.maxPrice || "");

  useEffect(() => {
    const timer = setTimeout(() => {
      onChange({ q, rating, inStock, minPrice, maxPrice });
    }, 300);
    return () => clearTimeout(timer);
  }, [q, rating, inStock, minPrice, maxPrice]);

  return (
    <div className="controls">
      <input
        placeholder="Search title..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <select value={rating} onChange={(e) => setRating(e.target.value)}>
        <option value="">Rating</option>
        <option value="5">5★</option>
        <option value="4">4★</option>
        <option value="3">3★</option>
        <option value="2">2★</option>
        <option value="1">1★</option>
      </select>
      <select value={inStock} onChange={(e) => setInStock(e.target.value)}>
        <option value="">Stock</option>
        <option value="true">In stock</option>
        <option value="false">Out of stock</option>
      </select>
      <input
        type="number"
        placeholder="Min £"
        value={minPrice}
        onChange={(e) => setMinPrice(e.target.value)}
        style={{ width: 100 }}
      />
      <input
        type="number"
        placeholder="Max £"
        value={maxPrice}
        onChange={(e) => setMaxPrice(e.target.value)}
        style={{ width: 100 }}
      />
    </div>
  );
}
