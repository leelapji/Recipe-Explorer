import { useEffect, useState } from "react";
import Stars from "./components/Stars.jsx";
import RecipeDrawer from "./components/RecipeDrawer.jsx";
import { fetchRecipes, searchRecipes } from "./api.js";
import FiltersRow from "./components/FiltersRow.jsx";
import "./App.css"

export default function App() {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [filters, setFilters] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      if (filters && Object.keys(filters).length) {
        const res = await searchRecipes({ ...filters, page, limit });
        setData(res.data || []);
        setTotal(res.total ?? (res.data?.length || 0));
      } else {
        const res = await fetchRecipes(page, limit);
        setData(res.data || []);
        setTotal(res.total || 0);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, [page, limit, filters]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-3xl font-bold text-center mb-6">🍳 Recipe Explorer</h2>

      <FiltersRow onApply={(q) => { setPage(1); setFilters(q); }} />

      <div className="flex items-center gap-4 mb-4">
        <span>Total: <b>{total}</b></span>
        <div className="ml-auto flex items-center gap-2">
          <span>Per page:</span>
          <select
            value={limit}
            onChange={(e) => { setPage(1); setLimit(Number(e.target.value)); }}
            className="border rounded-md px-2 py-1"
          >
            {[15, 20, 30, 40, 50].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-10 text-gray-500">Loading…</div>
      ) : data.length === 0 ? (
        <div className="text-center py-10 text-gray-500">No results found</div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full border">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left w-[420px]">Title</th>
                <th className="px-4 py-2 text-left">Cuisine</th>
                <th className="px-4 py-2 text-left">Rating</th>
                <th className="px-4 py-2 text-left">Total Time</th>
                <th className="px-4 py-2 text-left">Serves</th>
              </tr>
            </thead>
            <tbody>
              {data.map((r) => (
                <tr
                  key={r._id}
                  onClick={() => setSelected(r)}
                  className="hover:bg-gray-100 cursor-pointer"
                >
                  <td className="px-4 py-2 truncate">{r.title}</td>
                  <td className="px-4 py-2">{r.cuisine || "—"}</td>
                  <td className="px-4 py-2"><Stars value={r.rating ?? 0} /></td>
                  <td className="px-4 py-2">{r.total_time ?? "—"} mins</td>
                  <td className="px-4 py-2">{r.serves || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex justify-center gap-4 mt-6">
        <button
          disabled={page <= 1}
          onClick={() => setPage(p => p - 1)}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span className="px-4 py-2">Page {page}</span>
        <button
          disabled={(page * limit) >= total}
          onClick={() => setPage(p => p + 1)}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
        <button
          onClick={() => { setFilters(null); setPage(1); }}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-black rounded"
        >
          Clear Filters
        </button>
      </div>

      <RecipeDrawer recipe={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
