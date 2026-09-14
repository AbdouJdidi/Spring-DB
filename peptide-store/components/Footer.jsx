import React from "react";
import { FlaskConical } from "lucide-react";

const DISPLAY_FONT = "'Space Grotesk', 'Segoe UI', sans-serif";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "Catalog", href: "/#catalog" },
      { label: "Certificates of Analysis", href: "/coa" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [{ label: "Compliance policy", href: "/compliance" }],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950">
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <a href="/" className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                <FlaskConical className="w-3.5 h-3.5 text-white" />
              </span>
              <span
                className="text-base font-semibold text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Myogen
              </span>
            </a>
            <p className="mt-3 text-sm text-slate-500 max-w-[220px]">
              Catalogued research peptides, verified batch by batch.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {col.title}
              </p>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-300 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Myogen. For laboratory and
            research use only — not for human or veterinary use.
          </p>
          <a
            href="/compliance"
            className="text-xs text-slate-400 hover:text-white transition-colors shrink-0"
          >
            Read the full compliance policy →
          </a>
        </div>
      </div>
    </footer>
  );
}