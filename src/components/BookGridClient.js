"use client";
import { useState } from "react";
import Link from "next/link";

const GRADIENTS = [
  "linear-gradient(155deg, #1e3a8a 0%, #2563eb 55%, #0284c7 100%)",
  "linear-gradient(155deg, #065f46 0%, #059669 55%, #0d9488 100%)",
  "linear-gradient(155deg, #312e81 0%, #4338ca 55%, #6d28d9 100%)",
  "linear-gradient(155deg, #7c2d12 0%, #c2410c 55%, #b91c1c 100%)",
];

export default function BookGridClient({ books }) {
  const [cat, setCat] = useState("All");
  const categories = ["All", ...Array.from(new Set(books.map((b) => b.category || "Spoken")))];
  const filtered = cat === "All" ? books : books.filter((b) => (b.category || "Spoken") === cat);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition ${
              cat === c
                ? "bg-blue-600 text-white border-blue-600 shadow-md"
                : "bg-white text-slate-700 border-slate-200 hover:border-blue-400"
            }`}
          >
            • {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((b, idx) => {
          const off = b.oldPrice > b.price ? b.oldPrice - b.price : 0;
          return (
            <Link
              key={b.id}
              href={`/books/${b.slug}`}
              className="cc-light-card glass-card rounded-2xl flex flex-col hover:-translate-y-1.5 transition duration-300 group"
            >
              {b.badge && <div className="eha-ribbon">{b.badge}</div>}
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                {b.coverImage ? (
                  <img src={b.coverImage} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                ) : (
                  <div
                    className="w-full h-full p-5 flex flex-col justify-between text-white"
                    style={{ background: GRADIENTS[idx % GRADIENTS.length] }}
                  >
                    <span className="self-start px-2.5 py-1 rounded-md bg-white/20 text-[10px] font-bold uppercase">{b.category}</span>
                    <div>
                      <div className="text-[11px] uppercase tracking-widest text-white/80 mb-2">English Hujur Academy</div>
                      <h3 className="text-xl font-extrabold leading-snug">{b.title}</h3>
                    </div>
                    <div className="text-[11px] text-white/90 pt-3 border-t border-white/20 flex justify-between">
                      <span>{b.pages}</span>
                      <span>Hafez Kawsar</span>
                    </div>
                  </div>
                )}
                <div className="absolute top-2.5 right-2.5 flex flex-col items-end gap-1 z-10">
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-900/75 text-white text-[10px] font-bold">{b.category}</span>
                  {off > 0 && <span className="px-2 py-0.5 rounded-md bg-rose-600 text-white text-[10px] font-extrabold">৳{off} OFF</span>}
                </div>
              </div>
              <div className="p-4 text-center flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-900 group-hover:text-blue-700 transition leading-snug">{b.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">By {b.author}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-lg font-extrabold text-emerald-700">৳{b.price}/-</span>
                    {b.oldPrice > b.price && <span className="text-xs text-slate-400 line-through">৳{b.oldPrice}</span>}
                  </div>
                  <span className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm shadow">🛒</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
