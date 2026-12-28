import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import VideoPlayer from "@/components/VideoPlayer";

export const dynamic = "force-dynamic";

export default async function CustomLandingPage({ params }) {
  const page = await prisma.landingPage.findFirst({ where: { slug: params.slug, status: "Publish" } });
  if (!page) notFound();
  return (
    <section className="max-w-4xl mx-auto px-4 py-14 text-center space-y-6">
      <span className="inline-flex px-4 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-extrabold">{page.badge}</span>
      <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">{page.title}</h1>
      <p className="text-slate-600 text-lg max-w-2xl mx-auto">{page.subtitle}</p>
      {page.videoUrl && <div className="max-w-2xl mx-auto glass-card p-2 rounded-3xl"><VideoPlayer url={page.videoUrl} thumbnail={page.bannerImg} title={page.title} /></div>}
      {page.price > 0 && <div className="text-3xl font-extrabold text-emerald-700">৳{page.price}</div>}
      {page.features?.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto text-left">
          {page.features.map((f) => <div key={f} className="p-3.5 rounded-xl bg-white border border-blue-100 text-sm font-semibold">✓ {f}</div>)}
        </div>
      )}
      <a href={page.btnUrl || "/courses"} className="inline-flex px-8 py-3.5 rounded-2xl bg-blue-600 text-white font-extrabold shadow-lg">{page.btnText}</a>
    </section>
  );
}
