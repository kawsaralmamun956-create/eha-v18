import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function BookDetailPage({ params }) {
  const book = await prisma.book.findFirst({ where: { slug: params.slug, status: "Publish" } });
  if (!book) notFound();
  const saved = book.oldPrice > book.price ? book.oldPrice - book.price : 0;

  return (
    <section className="max-w-6xl mx-auto px-4 py-10 space-y-6">
      <Link href="/books" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-blue-200 text-blue-700 text-sm font-bold shadow-sm hover:bg-blue-50 transition">
        ← সকল বইসমূহে ফিরে যান
      </Link>
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5">
          <div className="cc-light-card glass-card rounded-3xl overflow-hidden">
            {book.badge && <div className="eha-ribbon">{book.badge}</div>}
            <div className="aspect-[3/4] bg-gradient-to-br from-blue-800 to-sky-600 text-white p-8 flex flex-col justify-between">
              {book.coverImage ? (
                <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover" />
              ) : (
                <>
                  <span className="self-start px-3 py-1 rounded-md bg-white/20 text-xs font-bold">{book.category}</span>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-white/80 mb-2">English Hujur Academy</div>
                    <h2 className="text-3xl font-extrabold leading-tight">{book.title}</h2>
                  </div>
                  <div className="pt-4 border-t border-white/20 text-sm flex justify-between">
                    <span>{book.pages}</span>
                    <span>{book.author}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold">{book.category}</span>
            {saved > 0 && <span className="px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-extrabold">৳{saved} ছাড়</span>}
            <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">সারা বাংলাদেশে ফ্রি ডেলিভারি</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">{book.title}</h1>
          <p className="text-sm font-semibold text-blue-700">লেখক: {book.author}</p>
          <p className="text-slate-700 leading-relaxed">{book.description}</p>
          <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-emerald-700">৳{book.price}/-</span>
            {book.oldPrice > book.price && <span className="text-lg text-slate-400 line-through">৳{book.oldPrice}</span>}
          </div>
          <a
            href={`https://wa.me/8801627726956?text=${encodeURIComponent("আমি অর্ডার করতে চাই: " + book.title + " (৳" + book.price + ")")}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full justify-center py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold shadow-lg transition"
          >
            এখনই অর্ডার করুন (WhatsApp / COD)
          </a>

          {book.highlights?.length > 0 && (
            <div className="pt-2 space-y-2">
              <h2 className="font-extrabold text-slate-900">যা যা থাকছে</h2>
              <div className="grid sm:grid-cols-2 gap-2">
                {book.highlights.map((h) => (
                  <div key={h} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700">✓ {h}</div>
                ))}
              </div>
            </div>
          )}

          {book.chapters?.length > 0 && (
            <div className="pt-2 space-y-2">
              <h2 className="font-extrabold text-slate-900">সূচিপত্র</h2>
              {book.chapters.map((ch, i) => (
                <div key={ch} className="p-3 rounded-xl bg-white border border-slate-200 text-sm font-semibold flex gap-3 items-center">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                  <span>{ch}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
