import prisma from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";

const DISPLAY_FONT = "'Space Grotesk', 'Segoe UI', sans-serif";
const PLACEHOLDER_IMAGE = "/product.png";

function Hero() {
  return (
    <section className="relative bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-16 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            <span className="text-xs font-medium tracking-wide text-blue-700">
              CATALOGED · RESEARCH USE ONLY
            </span>
          </div>

          <h1
            className="text-4xl sm:text-5xl font-semibold text-slate-900 leading-[1.1] max-w-lg"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            Built for researchers who check{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              their sources
            </span>
            .
          </h1>

          <p className="mt-6 text-lg text-slate-600 max-w-md leading-relaxed">
            Seven research compounds, each shipped with an independent
            Certificate of Analysis — so the number on the label matches
            what's actually in the vial.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="/products"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-medium shadow-sm shadow-blue-200 hover:from-blue-700 hover:to-blue-600 transition-colors"
            >
              Browse the catalog
            </a>
            <a
              href="#"
              className="px-6 py-3 rounded-xl border border-slate-300 text-slate-900 font-medium hover:bg-slate-50 transition-colors"
            >
              View research standards
            </a>
          </div>

          <div className="mt-10 flex gap-10">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Compounds
              </p>
              <p
                className="mt-1 text-xl font-semibold text-slate-900"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                7
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">
                COA
              </p>
              <p
                className="mt-1 text-xl font-semibold text-slate-900"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Every batch
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Shipping
              </p>
              <p
                className="mt-1 text-xl font-semibold text-slate-900"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Cold-chain
              </p>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end h-[420px]">
          <style>{`
            @keyframes float-breathe-a {
              0%, 100% { transform: translateY(0) scale(1) rotate(-4deg); }
              50% { transform: translateY(-12px) scale(1.035) rotate(-4deg); }
            }
            @keyframes float-breathe-b {
              0%, 100% { transform: translateY(0) scale(1) rotate(6deg); }
              50% { transform: translateY(-9px) scale(1.05) rotate(6deg); }
            }
            .vial-a { animation: float-breathe-a 4.6s ease-in-out infinite; }
            .vial-b { animation: float-breathe-b 5.4s ease-in-out infinite 0.7s; }
            @media (prefers-reduced-motion: reduce) {
              .vial-a, .vial-b { animation: none; }
            }
          `}</style>

          {/* Primary vial */}
          <div className="absolute left-2 top-4 w-56 sm:w-64">
            <div className="absolute inset-0 m-auto w-56 h-56 rounded-full bg-gradient-to-br from-blue-200/60 to-cyan-100/40 blur-3xl" />
            <img
              src={PLACEHOLDER_IMAGE}
              alt="Research peptide vial — replace with your product photography"
              className="vial-a relative w-full drop-shadow-2xl"
              style={{ transform: "rotate(-4deg)" }}
            />
          </div>

          {/* Secondary vial, offset lower-right so it reads as a separate object rather than crowding the first */}
          <div className="absolute right-0 bottom-0 w-36 sm:w-40">
            <div className="absolute inset-0 m-auto w-40 h-40 rounded-full bg-gradient-to-br from-cyan-200/50 to-blue-100/40 blur-2xl" />
            <img
              src={PLACEHOLDER_IMAGE}
              alt="Research peptide vial — replace with your product photography"
              className="vial-b relative w-full drop-shadow-xl"
              style={{ transform: "rotate(6deg)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Catalog({ products }) {
  return (
    <section id="catalog" className="bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="max-w-lg mb-10">
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-600 mb-3">
            Our compounds
          </p>
          <h2
            className="text-3xl font-semibold text-slate-900 leading-tight"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            Laboratory research materials.
          </h2>
          <p className="mt-3 text-slate-600">
            Browse the current catalog by compound, research focus, and
            testing status.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

// This IS app/page.js — a server component that fetches directly from the
// database, exactly like app/products/page.jsx does. No static array, no
// prop-passing from somewhere else — this is the actual data source.
export default async function HomePage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "asc" },
  });

  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
    >
      <Hero />
      <Catalog products={products} />
    </div>
  );
}