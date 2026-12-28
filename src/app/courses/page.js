import { prisma } from "@/lib/prisma";
import VideoPlayer from "@/components/VideoPlayer";

export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  const courses = await prisma.course.findMany({ where: { status: "Publish" }, orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] });
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">কোর্সসমূহ</h1>
        <p className="text-slate-600 mt-2">লাইভ, রেকর্ডেড ও ব্যক্তিগত ওয়ান-টু-ওয়ান কোচিং।</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((c) => (
          <div key={c.id} className="cc-light-card glass-card rounded-2xl overflow-hidden flex flex-col">
            {c.videoUrl ? (
              <VideoPlayer url={c.videoUrl} thumbnail={c.thumbnail} title={c.title} />
            ) : c.thumbnail ? (
              <img src={c.thumbnail} alt={c.title} className="aspect-video w-full object-cover" />
            ) : null}
            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">{c.category}</span>
                <h2 className="mt-2 text-lg font-extrabold text-slate-900">{c.title}</h2>
                <p className="text-sm text-slate-600 mt-1">{c.shortDesc}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xl font-extrabold text-emerald-700">৳{c.price}</span>
                  {c.oldPrice > c.price && <span className="ml-2 text-xs text-slate-400 line-through">৳{c.oldPrice}</span>}
                </div>
                <a href={`https://wa.me/8801627726956?text=${encodeURIComponent("আমি ভর্তি হতে চাই: " + c.title)}`} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">ভর্তি হন</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
