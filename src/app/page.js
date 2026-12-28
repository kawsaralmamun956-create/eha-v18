import Link from "next/link";
import { prisma } from "@/lib/prisma";
import VideoPlayer from "@/components/VideoPlayer";
import BookGridClient from "@/components/BookGridClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let config = {};
  let books = [];
  let courses = [];
  let reviews = [];
  try {
    const [cfgRow, bList, cList, rList] = await Promise.all([
      prisma.siteSetting.findUnique({ where: { key: "site_config" } }),
      prisma.book.findMany({ where: { status: "Publish" }, orderBy: { sortOrder: "asc" }, take: 8 }),
      prisma.course.findMany({ where: { status: "Publish" }, orderBy: { sortOrder: "asc" }, take: 6 }),
      prisma.review.findMany({ where: { status: "Publish" }, orderBy: { createdAt: "desc" }, take: 6 }),
    ]);
    config = cfgRow?.value || {};
    books = bList;
    courses = cList;
    reviews = rList;
  } catch (e) {
    console.error("Home DB not ready yet:", e?.message);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 sm:py-14 space-y-16">
      {/* Hero */}
      <section className="grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="inline-flex px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold">
            {config.heroBadge || "সহজ ও বাস্তবভিত্তিক ইংরেজি শিক্ষা প্ল্যাটফর্ম"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
            {config.heroTitle || "ইংরেজির ভয় দূর করুন, আত্মবিশ্বাসের সাথে কথা বলুন"}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {config.heroSubtitle || "Listening, Speaking, Reading এবং Writing—এই চারটি দক্ষতা সহজ বাংলা ও বাস্তব অনুশীলনের মাধ্যমে শিখুন।"}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/courses" className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg transition">কোর্সগুলো দেখুন</Link>
            <Link href="/coaching" className="px-6 py-3 rounded-xl bg-white border border-blue-200 text-blue-700 hover:bg-blue-50 font-bold shadow-sm transition">ব্যক্তিগত কোচিং নিন</Link>
          </div>
          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              [config.statStudents || "৩,২৮৬+", "সফল শিক্ষার্থী"],
              [config.statBatches || "৫০+", "রানিং ব্যাচ"],
              [config.statRating || "৪.৯/৫", "শিক্ষার্থী রেটিং"],
            ].map(([val, lbl]) => (
              <div key={lbl} className="glass-card rounded-2xl p-4 text-center">
                <div className="text-xl sm:text-2xl font-extrabold text-slate-900">{val}</div>
                <div className="text-xs text-slate-500 mt-0.5">{lbl}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="glass-card p-3 rounded-3xl">
            <VideoPlayer url={config.heroVideoUrl} title="English Hujur Academy Intro" />
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">কেন English Hujur Academy?</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            ["Listening", "সহজ অডিও ও কথোপকথন শুনে বোঝার দক্ষতা।"],
            ["Speaking", "ভয় ছাড়াই প্রতিদিনের বাস্তব ইংরেজি বলার অনুশীলন।"],
            ["Reading", "অক্ষরের সাউন্ড ও ফনিক্স বুঝে সাবলীল রিডিং।"],
            ["Writing", "দৈনন্দিন ও পেশাগত কাজে সঠিক ইংরেজি লেখা।"],
          ].map(([t, d]) => (
            <div key={t} className="cc-light-card glass-card rounded-2xl p-5 space-y-1.5">
              <h3 className="text-lg font-extrabold text-blue-700">{t}</h3>
              <p className="text-sm text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Courses */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">জনপ্রিয় কোর্সসমূহ</h2>
          <Link href="/courses" className="text-sm font-bold text-blue-700 hover:underline">সব দেখুন →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {courses.map((c) => (
            <div key={c.id} className="cc-light-card glass-card rounded-2xl p-5 flex flex-col justify-between gap-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold">{c.category}</span>
                <h3 className="mt-2 font-extrabold text-slate-900">{c.title}</h3>
                <p className="mt-1 text-xs text-slate-600">{c.shortDesc}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="font-extrabold text-emerald-700 text-lg">৳{c.price}</span>
                <Link href="/courses" className="px-3.5 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold">বিস্তারিত</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Books Storefront */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">বইসমূহ</h2>
          <p className="text-sm text-slate-600 mt-1">যেকোনো বইয়ে ক্লিক করে বিস্তারিত দেখে অর্ডার করুন।</p>
        </div>
        <BookGridClient books={books} />
      </section>

      {/* Video Reviews */}
      {reviews.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 text-center">শিক্ষার্থীদের রিভিউ</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((r) => (
              <div key={r.id} className="cc-light-card glass-card rounded-2xl overflow-hidden flex flex-col">
                {r.videoUrl && <VideoPlayer url={r.videoUrl} thumbnail={r.thumbnail} title={r.name} />}
                <div className="p-4 space-y-1">
                  <div className="text-amber-500 text-sm">{"★".repeat(r.rating || 5)}</div>
                  <p className="text-sm text-slate-700">{r.quote}</p>
                  <div className="text-xs font-bold text-slate-900 pt-1">— {r.name} {r.batch ? `• ${r.batch}` : ""}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
