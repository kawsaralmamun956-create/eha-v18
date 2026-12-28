"use client";
import { useEffect, useState } from "react";

const TABS = [
  ["books", "বই"],
  ["courses", "কোর্স"],
  ["pdfs", "পিডিএফ"],
  ["landing", "ল্যান্ডিং পেজ"],
  ["reviews", "ভিডিও রিভিউ"],
  ["settings", "সেটিংস"],
];

export default function AdminPage() {
  const [user, setUser] = useState(undefined);
  const [tab, setTab] = useState("books");
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [data, setData] = useState({ books: [], courses: [], pdfs: [], pages: [], reviews: [], config: {} });
  const [newItem, setNewItem] = useState({});

  async function checkAuth() {
    const r = await fetch("/api/auth/me", { cache: "no-store" });
    const j = await r.json();
    setUser(j.user);
    if (j.user?.role === "ADMIN") loadAll();
  }

  async function loadAll() {
    const [b, c, p, l, rv, s] = await Promise.all([
      fetch("/api/books?all=1").then((r) => r.json()),
      fetch("/api/courses?all=1").then((r) => r.json()),
      fetch("/api/pdfs?all=1").then((r) => r.json()),
      fetch("/api/landing-pages?all=1").then((r) => r.json()),
      fetch("/api/reviews?all=1").then((r) => r.json()),
      fetch("/api/settings").then((r) => r.json()),
    ]);
    setData({
      books: b.books || [],
      courses: c.courses || [],
      pdfs: p.pdfs || [],
      pages: l.pages || [],
      reviews: rv.reviews || [],
      config: s.config || {},
    });
  }

  useEffect(() => { checkAuth(); }, []);

  async function handleLogin(e) {
    e.preventDefault();
    setMsg("");
    const r = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginForm),
    });
    const j = await r.json();
    if (!r.ok) { setMsg(j.error || "লগইন ব্যর্থ"); return; }
    if (j.user?.role !== "ADMIN") { setMsg("শুধু Admin অ্যাকাউন্ট দিয়ে লগইন করুন"); return; }
    setUser(j.user);
    loadAll();
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
  }

  async function addRecord(endpoint, payload) {
    const r = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (r.ok) { setNewItem({}); setMsg("✓ ডেটাবেজে স্থায়ীভাবে সেভ হয়েছে!"); loadAll(); }
    else { setMsg("⚠ সেভ করা যায়নি"); }
  }

  async function deleteRecord(endpoint, id) {
    if (!confirm("মুছে ফেলবেন?")) return;
    await fetch(`${endpoint}?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    loadAll();
  }

  async function saveSettings(e) {
    e.preventDefault();
    const r = await fetch("/api/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data.config) });
    setMsg(r.ok ? "✓ সেটিংস Neon ডেটাবেজে সেভ হয়েছে!" : "⚠ সেভ হয়নি");
  }

  if (user === undefined) {
    return <div className="p-16 text-center text-slate-600 font-bold">লোড হচ্ছে...</div>;
  }

  if (!user || user.role !== "ADMIN") {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <form onSubmit={handleLogin} className="glass-card rounded-3xl p-8 space-y-4">
          <h1 className="text-2xl font-extrabold text-slate-900 text-center">অ্যাডমিন লগইন (V18)</h1>
          {msg && <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">{msg}</div>}
          <input type="email" required placeholder="Admin ইমেইল" value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
          <input type="password" required placeholder="পাসওয়ার্ড" value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
          <button type="submit" className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow">লগইন করুন</button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-12 gap-6">
      <aside className="lg:col-span-3 glass-card rounded-2xl p-4 h-fit space-y-1.5">
        <div className="px-3 py-2 text-xs font-extrabold text-slate-500 uppercase">V18 অ্যাডমিন প্যানেল</div>
        {TABS.map(([id, label]) => (
          <button key={id} type="button" onClick={() => { setTab(id); setMsg(""); }} className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold transition ${tab === id ? "bg-blue-600 text-white shadow" : "text-slate-700 hover:bg-blue-50"}`}>
            {label}
          </button>
        ))}
        <button type="button" onClick={handleLogout} className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold text-rose-600 hover:bg-rose-50 mt-4">লগআউট</button>
      </aside>

      <div className="lg:col-span-9 space-y-5">
        {msg && <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold">{msg}</div>}

        {tab === "books" && (
          <div className="space-y-5">
            <form onSubmit={(e) => { e.preventDefault(); addRecord("/api/books", newItem); }} className="glass-card rounded-2xl p-5 grid sm:grid-cols-3 gap-3">
              <div className="sm:col-span-3 font-extrabold text-slate-900">+ নতুন বই যোগ করুন</div>
              <input required placeholder="বইয়ের নাম" value={newItem.title || ""} onChange={(e) => setNewItem({ ...newItem, title: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input placeholder="ক্যাটাগরি (Spoken/Reading/Kids)" value={newItem.category || ""} onChange={(e) => setNewItem({ ...newItem, category: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input type="number" placeholder="মূল্য (৳)" value={newItem.price || ""} onChange={(e) => setNewItem({ ...newItem, price: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input type="number" placeholder="পুরোনো দাম (৳)" value={newItem.oldPrice || ""} onChange={(e) => setNewItem({ ...newItem, oldPrice: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <select value={newItem.status || "Publish"} onChange={(e) => setNewItem({ ...newItem, status: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white">
                <option value="Publish">Publish</option><option value="Draft">Draft</option><option value="Hide">Hide</option>
              </select>
              <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-sm">বই সেভ করুন</button>
            </form>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.books.map((b) => (
                <div key={b.id} className="glass-card rounded-2xl p-4 space-y-1.5">
                  <div className="flex justify-between text-xs"><span className="font-bold text-blue-700">{b.category}</span><span className="font-bold">{b.status}</span></div>
                  <div className="font-extrabold text-slate-900">{b.title}</div>
                  <div className="text-emerald-700 font-bold">৳{b.price}</div>
                  <button type="button" onClick={() => deleteRecord("/api/books", b.id)} className="text-xs font-bold text-rose-600 hover:underline pt-1">মুছে ফেলুন</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "courses" && (
          <div className="space-y-5">
            <form onSubmit={(e) => { e.preventDefault(); addRecord("/api/courses", newItem); }} className="glass-card rounded-2xl p-5 grid sm:grid-cols-3 gap-3">
              <div className="sm:col-span-3 font-extrabold text-slate-900">+ নতুন কোর্স যোগ করুন</div>
              <input required placeholder="কোর্সের নাম" value={newItem.title || ""} onChange={(e) => setNewItem({ ...newItem, title: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input placeholder="ক্যাটাগরি" value={newItem.category || ""} onChange={(e) => setNewItem({ ...newItem, category: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input type="number" placeholder="মূল্য (৳)" value={newItem.price || ""} onChange={(e) => setNewItem({ ...newItem, price: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input placeholder="ভিডিও লিংক (YouTube/Vidlify/MP4)" value={newItem.videoUrl || ""} onChange={(e) => setNewItem({ ...newItem, videoUrl: e.target.value })} className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-sm">কোর্স সেভ করুন</button>
            </form>
            <div className="grid sm:grid-cols-2 gap-4">
              {data.courses.map((c) => (
                <div key={c.id} className="glass-card rounded-2xl p-4 space-y-1">
                  <div className="font-extrabold text-slate-900">{c.title}</div>
                  <div className="text-xs text-slate-500">{c.category} • ৳{c.price}</div>
                  <button type="button" onClick={() => deleteRecord("/api/courses", c.id)} className="text-xs font-bold text-rose-600 hover:underline pt-1">মুছে ফেলুন</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "pdfs" && (
          <div className="space-y-5">
            <form onSubmit={(e) => { e.preventDefault(); addRecord("/api/pdfs", newItem); }} className="glass-card rounded-2xl p-5 grid sm:grid-cols-3 gap-3">
              <div className="sm:col-span-3 font-extrabold text-slate-900">+ নতুন পিডিএফ যোগ করুন</div>
              <input required placeholder="পিডিএফ শিরোনাম" value={newItem.title || ""} onChange={(e) => setNewItem({ ...newItem, title: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input type="number" placeholder="মূল্য (৳)" value={newItem.price || ""} onChange={(e) => setNewItem({ ...newItem, price: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input placeholder="PDF ডাউনলোড লিংক" value={newItem.fileUrl || ""} onChange={(e) => setNewItem({ ...newItem, fileUrl: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-sm">পিডিএফ সেভ করুন</button>
            </form>
            <div className="grid sm:grid-cols-2 gap-4">
              {data.pdfs.map((p) => (
                <div key={p.id} className="glass-card rounded-2xl p-4 space-y-1">
                  <div className="font-extrabold text-slate-900">{p.title}</div>
                  <div className="text-xs text-slate-500">৳{p.price}</div>
                  <button type="button" onClick={() => deleteRecord("/api/pdfs", p.id)} className="text-xs font-bold text-rose-600 hover:underline pt-1">মুছে ফেলুন</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "landing" && (
          <div className="space-y-5">
            <form onSubmit={(e) => { e.preventDefault(); addRecord("/api/landing-pages", { ...newItem, features: String(newItem.features || "").split("\n").filter(Boolean) }); }} className="glass-card rounded-2xl p-5 grid sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2 font-extrabold text-slate-900">+ নতুন ল্যান্ডিং পেজ তৈরি করুন</div>
              <input required placeholder="শিরোনাম" value={newItem.title || ""} onChange={(e) => setNewItem({ ...newItem, title: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input required placeholder="Slug (যেমন: special-offer)" value={newItem.slug || ""} onChange={(e) => setNewItem({ ...newItem, slug: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono" />
              <input placeholder="সাব-টাইটেল" value={newItem.subtitle || ""} onChange={(e) => setNewItem({ ...newItem, subtitle: e.target.value })} className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input placeholder="ভিডিও লিংক" value={newItem.videoUrl || ""} onChange={(e) => setNewItem({ ...newItem, videoUrl: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input type="number" placeholder="মূল্য (৳)" value={newItem.price || ""} onChange={(e) => setNewItem({ ...newItem, price: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <button type="submit" className="sm:col-span-2 px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-sm">ল্যান্ডিং পেজ তৈরি করুন</button>
            </form>
            <div className="grid sm:grid-cols-2 gap-4">
              {data.pages.map((p) => (
                <div key={p.id} className="glass-card rounded-2xl p-4 space-y-1">
                  <div className="font-extrabold text-slate-900">{p.title}</div>
                  <div className="text-xs font-mono text-blue-700">/lp/{p.slug}</div>
                  <button type="button" onClick={() => deleteRecord("/api/landing-pages", p.id)} className="text-xs font-bold text-rose-600 hover:underline pt-1">মুছে ফেলুন</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "reviews" && (
          <div className="space-y-5">
            <form onSubmit={(e) => { e.preventDefault(); addRecord("/api/reviews", newItem); }} className="glass-card rounded-2xl p-5 grid sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2 font-extrabold text-slate-900">+ নতুন ভিডিও / ছবির রিভিউ</div>
              <input required placeholder="শিক্ষার্থীর নাম" value={newItem.name || ""} onChange={(e) => setNewItem({ ...newItem, name: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input placeholder="ব্যাচ" value={newItem.batch || ""} onChange={(e) => setNewItem({ ...newItem, batch: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input placeholder="ভিডিও লিংক (YouTube/Vidlify/MP4)" value={newItem.videoUrl || ""} onChange={(e) => setNewItem({ ...newItem, videoUrl: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <input placeholder="থাম্বনেইল / ছবির লিংক" value={newItem.thumbnail || ""} onChange={(e) => setNewItem({ ...newItem, thumbnail: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <textarea placeholder="মন্তব্য" value={newItem.quote || ""} onChange={(e) => setNewItem({ ...newItem, quote: e.target.value })} className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <button type="submit" className="sm:col-span-2 px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-sm">রিভিউ সেভ করুন</button>
            </form>
            <div className="grid sm:grid-cols-2 gap-4">
              {data.reviews.map((r) => (
                <div key={r.id} className="glass-card rounded-2xl p-4 space-y-1">
                  <div className="font-extrabold text-slate-900">{r.name} • {r.batch}</div>
                  <div className="text-xs text-slate-600">{r.quote}</div>
                  <button type="button" onClick={() => deleteRecord("/api/reviews", r.id)} className="text-xs font-bold text-rose-600 hover:underline pt-1">মুছে ফেলুন</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "settings" && (
          <form onSubmit={saveSettings} className="glass-card rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">সাইট সেটিংস ও অফার বার (সরাসরি Neon DB)</h2>
            <input placeholder="হিরো শিরোনাম" value={data.config.heroTitle || ""} onChange={(e) => setData({ ...data, config: { ...data.config, heroTitle: e.target.value } })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
            <input placeholder="হিরো ভিডিও লিংক (YouTube/Vidlify/MP4)" value={data.config.heroVideoUrl || ""} onChange={(e) => setData({ ...data, config: { ...data.config, heroVideoUrl: e.target.value } })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
            <input placeholder="অফার মার্কিউ লেখা" value={data.config.marqueeText || ""} onChange={(e) => setData({ ...data, config: { ...data.config, marqueeText: e.target.value } })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
            <label className="flex items-center gap-2 text-sm font-bold">
              <input type="checkbox" checked={data.config.marqueeEnabled !== false} onChange={(e) => setData({ ...data, config: { ...data.config, marqueeEnabled: e.target.checked } })} />
              টপ স্ক্রলিং অফার বার চালু রাখুন
            </label>
            <button type="submit" className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm shadow">সেটিংস সেভ করুন</button>
          </form>
        )}
      </div>
    </div>
  );
}
