import React from "react";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import {
  FileCheck2,
  Snowflake,
  ChevronLeft,
} from "lucide-react";
import AddToCartButton from "@/components/AddToCartButton";
import ImageCarousel from "@/components/ImageCarousel";

const DISPLAY_FONT = "'Space Grotesk', 'Segoe UI', sans-serif";
const PLACEHOLDER_IMAGE = "/hero-product.png"; // in your real project this lives in /public

function RelatedCard({ product }) {
  return (
    <a
      href={`/products/${product.slug}`}
      className="group rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-slate-300 hover:shadow-md transition-all block"
    >
      <div className="bg-gradient-to-b from-blue-50/70 to-white aspect-square flex items-center justify-center p-6">
        <img
          src={product.images?.[0] || PLACEHOLDER_IMAGE}
          alt={product.name}
          className="max-h-full max-w-full object-contain"
        />
      </div>
      <div className="p-4">
        <p className="text-xs text-slate-500">{product.category}</p>
        <h3
          className="mt-1 font-semibold text-slate-900"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          {product.name}
        </h3>
      </div>
    </a>
  );
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) notFound();

  const related = await prisma.product.findMany({
    where: { slug: { not: slug } },
    take: 3,
  });

  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
    >
      <div className="max-w-6xl mx-auto px-6 pt-10 pb-20">
        <a
          href="/#catalog"
          className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-900 transition-colors mb-8"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to catalog
        </a>

        <div className="grid lg:grid-cols-2 gap-14">
          {/* Image panel */}
          <div className="relative rounded-2xl bg-gradient-to-b from-blue-50/70 to-white border border-slate-200 aspect-square p-12">
            <ImageCarousel images={product.images} alt={product.name} />
          </div>

          {/* Details */}
          <div>
            <span className="inline-block text-xs font-medium text-slate-500 border border-slate-200 rounded-full px-2.5 py-1">
              {product.category}
            </span>

            <h1
              className="mt-4 text-3xl sm:text-4xl font-semibold text-slate-900 leading-tight"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              {product.name}
            </h1>

            <p className="mt-4 text-slate-600 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-blue-700 bg-blue-50 rounded-full px-2.5 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* COA callout */}
            <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50/50 p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white border border-blue-200 flex items-center justify-center shrink-0">
                <FileCheck2 className="w-4.5 h-4.5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900">
                  Certificate of Analysis available
                </p>
                <p className="text-xs text-slate-500">
                  Batch-specific COA, verified by independent lab testing
                </p>
              </div>
              {product.coaUrl ? (
                <a
                  href={product.coaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-blue-700 hover:text-blue-900 shrink-0"
                >
                  View COA
                </a>
              ) : (
                <span className="text-sm text-slate-400 shrink-0">
                  Not yet uploaded
                </span>
              )}
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">
              <Snowflake className="w-4 h-4 text-blue-600" />
              {product.storageNote}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <AddToCartButton product={product} />
              <button className="px-6 py-3 rounded-xl border border-slate-300 text-slate-900 font-medium hover:bg-slate-50 transition-colors">
                Request bulk pricing
              </button>
            </div>
          </div>
        </div>

        {/* Related compounds */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2
              className="text-xl font-semibold text-slate-900 mb-6"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              Other compounds
            </h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {related.map((p) => (
                <RelatedCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}