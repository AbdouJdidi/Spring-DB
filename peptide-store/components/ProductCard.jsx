import React from "react";
import { Heart, ArrowUpRight } from "lucide-react";

const DISPLAY_FONT = "'Space Grotesk', 'Segoe UI', sans-serif";
const PLACEHOLDER_IMAGE = "/hero-product.png";

export default function ProductCard({ product }) {
  const accent =
    product.category === "Research Compound" ? "bg-cyan-400" : "bg-blue-500";
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-slate-300 hover:shadow-md transition-all">
      <div className="relative bg-slate-100 aspect-square">
        <img
          src={product.images?.[0] || PLACEHOLDER_IMAGE}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <button
          type="button"
          aria-label="Save to wishlist"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 transition-colors"
        >
          <Heart className="w-4 h-4" />
        </button>
        <span className={`absolute top-3 left-3 h-1 w-1 rounded-full ${accent}`} />
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between gap-2">
          <h3
            className="text-lg font-semibold text-slate-900"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            {product.name}
          </h3>
          <span className="shrink-0 text-xs font-medium text-slate-500 border border-slate-200 rounded-full px-2.5 py-1">
            {product.category}
          </span>
        </div>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
          {product.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs text-blue-700 bg-blue-50 rounded-full px-2.5 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-400 font-mono">
            {product.storageNote || "Lyophilized · store ≤ -20°C"}
          </span>
          <a
            href={`/products/${product.slug || product.id}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-900"
          >
            View details
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}