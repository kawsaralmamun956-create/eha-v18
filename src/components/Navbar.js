import Link from "next/link";

export default function Navbar({ config }) {
  const marqueeEnabled = config?.marqueeEnabled !== false;
  const marqueeText = config?.marqueeText || "নতুন ব্যাচে ভর্তি চলছে! স্পেশাল বান্ডেল অফারে আজই যুক্ত হোন";
  return (
    <header className="sticky top-0 z-40">
      {marqueeEnabled && (
        <div
          className="overflow-hidden py-1.5 text-xs font-bold"
          style={{ background: config?.marqueeBg || "#b91c1c", color: config?.marqueeTextColor || "#ffffff" }}
        >
          <div className="eha-marquee-track gap-12">
            <span>{marqueeText}</span>
            <span>•</span>
            <span>{marqueeText}</span>
            <span>•</span>
            <span>{marqueeText}</span>
            <span>•</span>
            <span>{marqueeText}</span>
          </div>
        </div>
      )}
      <div className="bg-white/90 backdrop-blur border-b border-blue-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-extrabold flex items-center justify-center shadow">
              EHA
            </div>
            <div>
              <div className="font-extrabold text-slate-900 leading-tight">{config?.siteName || "English Hujur Academy"}</div>
              <div className="text-[11px] text-slate-500">সহজ ও বাস্তবভিত্তিক ইংরেজি শিক্ষা</div>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-2xl border border-blue-100 bg-white/90 shadow-sm text-sm font-bold text-slate-700">
            <Link href="/" className="px-3.5 py-1.5 rounded-xl hover:bg-blue-50 hover:text-blue-700 transition">হোম</Link>
            <Link href="/courses" className="px-3.5 py-1.5 rounded-xl hover:bg-blue-50 hover:text-blue-700 transition">কোর্স</Link>
            <Link href="/coaching" className="px-3.5 py-1.5 rounded-xl hover:bg-blue-50 hover:text-blue-700 transition">ওয়ান-টু-ওয়ান ভিআইপি</Link>
            <Link href="/books" className="px-3.5 py-1.5 rounded-xl hover:bg-blue-50 hover:text-blue-700 transition">বই</Link>
            <Link href="/pdf" className="px-3.5 py-1.5 rounded-xl hover:bg-blue-50 hover:text-blue-700 transition">পিডিএফ</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/admin" className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow transition">
              অ্যাডমিন প্যানেল
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
