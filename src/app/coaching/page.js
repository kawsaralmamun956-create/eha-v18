import VideoPlayer from "@/components/VideoPlayer";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function CoachingPage() {
  const row = await prisma.siteSetting.findUnique({ where: { key: "site_config" } }).catch(() => null);
  const cfg = row?.value || {};
  return (
    <section className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-6 space-y-4">
        <span className="inline-flex px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold">ওয়ান-টু-ওয়ান ভিআইপি কোচিং</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">ইংরেজি শিখুন সরাসরি ব্যক্তিগত শিক্ষকের তত্ত্বাবধানে</h1>
        <p className="text-slate-600">প্রবাসী ও ব্যস্ত পেশাজীবীদের জন্য পছন্দমতো সময়ে লাইভ প্র্যাকটিস ও ব্যক্তিগত ফিডব্যাক।</p>
        <a href={`https://wa.me/8801627726956?text=${encodeURIComponent("আমি VIP ওয়ান-টু-ওয়ান কোচিং সম্পর্কে জানতে চাই")}`} target="_blank" rel="noreferrer" className="inline-flex px-6 py-3 rounded-xl bg-blue-600 text-white font-bold shadow-lg">
          ফ্রি ডেমো ক্লাস বুক করুন (WhatsApp)
        </a>
      </div>
      <div className="lg:col-span-6">
        <div className="glass-card p-3 rounded-3xl">
          <VideoPlayer url={cfg.heroVideoUrl} title="VIP 1-to-1 Coaching" />
        </div>
      </div>
    </section>
  );
}
