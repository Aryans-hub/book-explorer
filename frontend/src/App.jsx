import { useEffect, useState } from "react";
import BookCard from "./components/BookCard.jsx";
import Filters from "./components/Filters.jsx";
import BookDetail from "./components/BookDetail.jsx";
import { fetchBooks } from "./api.js";
import "./styles.css";

export default function App() {
  const [books, setBooks] = useState([]);
  const [meta, setMeta] = useState({ page: 1, pages: 1, total: 0, limit: 20 });
  const [params, setParams] = useState({ page: 1, limit: 20 });
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  async function load(p = params) {
    setLoading(true);
    try {
      const data = await fetchBooks(p);
      setBooks(data.data);
      setMeta(data.meta);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);
  useEffect(() => { load(params); }, [params.page, params.q, params.rating, params.inStock, params.minPrice, params.maxPrice]);

  function updateFilters(f) {
    setParams({ ...params, page: 1, ...f });
  }

  return (
    <div className="container">
      <div className="header">
        <div className="brand">📚 Book Explorer</div>
        <Filters onChange={updateFilters} initial={params} />
      </div>

      {loading && <p>Loading...</p>}
      {!loading && books.length === 0 && <p>No results.</p>}

      <div className="grid">
        {books.map((b) => (
          <BookCard key={b._id} book={b} onOpen={setSelected} />
        ))}
      </div>

      <div className="pagination">
        <button disabled={meta.page <= 1} onClick={() => setParams({ ...params, page: meta.page - 1 })}>Prev</button>
        <span>Page {meta.page} / {meta.pages}</span>
        <button disabled={meta.page >= meta.pages} onClick={() => setParams({ ...params, page: meta.page + 1 })}>Next</button>
      </div>

      <div className="footer">
        Showing {books.length} of {meta.total} results.
      </div>

      <BookDetail book={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
