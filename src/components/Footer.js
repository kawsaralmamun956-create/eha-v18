import Link from "next/link";

export default function Footer({ config }) {
  return (
    <footer className="mt-16 border-t border-blue-100 bg-white/90">
      <div className="max-w-7xl mx-auto px-4 py-10 grid sm:grid-cols-3 gap-8 text-sm text-slate-600">
        <div>
          <div className="font-extrabold text-slate-900 text-lg mb-2">{config?.siteName || "English Hujur Academy"}</div>
          <p className="leading-relaxed">প্রতিষ্ঠাতা: কাওসার আল মামুন (ইংরেজি শিক্ষক, হাফেজ ও One-to-One Personal English Coach)।</p>
        </div>
        <div>
          <div className="font-bold text-slate-900 mb-2">প্রধান মেনু</div>
          <div className="flex flex-col gap-1.5">
            <Link href="/" className="hover:text-blue-700">হোম</Link>
            <Link href="/courses" className="hover:text-blue-700">কোর্সসমূহ</Link>
            <Link href="/books" className="hover:text-blue-700">বইসমূহ</Link>
            <Link href="/pdf" className="hover:text-blue-700">পিডিএফ</Link>
          </div>
        </div>
        <div>
          <div className="font-bold text-slate-900 mb-2">যোগাযোগ</div>
          <p>WhatsApp: {config?.whatsappNumber || "01627-726956"}</p>
          <p>ইমেইল: {config?.contactEmail || "englishhujuracademy@gmail.com"}</p>
        </div>
      </div>
      <div className="text-center text-xs text-slate-500 py-4 border-t border-slate-100">
        © {new Date().getFullYear()} English Hujur Academy — সর্বস্বত্ব সংরক্ষিত।
      </div>
    </footer>
  );
}
