    "use client";

import React, { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import ProductCard from "./ProductCard";

const DISPLAY_FONT = "'Space Grotesk', 'Segoe UI', sans-serif";

export default function ShopCatalog({ products }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [activeTags, setActiveTags] = useState([]);

  const categories = useMemo(
    () => ["All", ...new Set(products.map((p) => p.category))],
    [products]
  );

  const allTags = useMemo(
    () => [...new Set(products.flatMap((p) => p.tags))].sort(),
    [products]
  );

  const toggleTag = (tag) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      const matchesCategory = category === "All" || p.category === category;
      const matchesTags =
        activeTags.length === 0 ||
        activeTags.every((tag) => p.tags.includes(tag));
      return matchesQuery && matchesCategory && matchesTags;
    });
  }, [products, query, category, activeTags]);

  return (
    <div className="max-w-6xl mx-auto px-6 pt-12 pb-20">
      <div className="max-w-lg mb-8">
        <h1
          className="text-3xl font-semibold text-slate-900"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          The full catalog
        </h1>
        <p className="mt-2 text-slate-600">
          Search or filter by category and research focus.
        </p>
      </div>

      {/* Search + category */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search compounds..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`shrink-0 px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                category === cat
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Tag filters */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        <span className="text-xs text-slate-400 mr-1">Research focus:</span>
        {allTags.map((tag) => {
          const active = activeTags.includes(tag);
          return (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`text-xs rounded-full px-2.5 py-1 border transition-colors ${
                active
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "bg-blue-50 border-transparent text-blue-700 hover:border-blue-200"
              }`}
            >
              {tag}
            </button>
          );
        })}
        {activeTags.length > 0 && (
          <button
            onClick={() => setActiveTags([])}
            className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600 ml-1"
          >
            <X className="w-3 h-3" />
            Clear
          </button>
        )}
      </div>

      <p className="text-sm text-slate-500 mb-4">
        {filtered.length} compound{filtered.length !== 1 ? "s" : ""}
      </p>

      {filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed border-slate-200 rounded-2xl">
          <p className="text-slate-500">No compounds match those filters.</p>
        </div>
      )}
    </div>
  );
}