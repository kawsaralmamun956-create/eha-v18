import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function PdfPage() {
  const pdfs = await prisma.pdfItem.findMany({ where: { status: "Publish" }, orderBy: { createdAt: "desc" } });
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">পিডিএফ ও লেকচার শিট</h1>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {pdfs.map((p) => (
          <div key={p.id} className="cc-light-card glass-card rounded-2xl overflow-hidden flex flex-col">
            {p.coverImage && <img src={p.coverImage} alt={p.title} className="aspect-[3/4] w-full object-cover" />}
            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">{p.category}</span>
                <h2 className="mt-2 font-extrabold text-slate-900">{p.title}</h2>
                <p className="text-sm text-slate-600 mt-1">{p.shortDesc}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xl font-extrabold text-emerald-700">৳{p.price}</span>
                <a href={`https://wa.me/8801627726956?text=${encodeURIComponent("আমি PDF নিতে চাই: " + p.title)}`} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">সংগ্রহ করুন</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
