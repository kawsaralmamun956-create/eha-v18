import { prisma } from "@/lib/prisma";
import BookGridClient from "@/components/BookGridClient";

export const dynamic = "force-dynamic";

export default async function BooksPage() {
  const books = await prisma.book.findMany({ where: { status: "Publish" }, orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] });
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-flex px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold mb-2">হার্ড কপি বই</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">বইসমূহ</h1>
        <p className="text-slate-600 mt-2">স্পোকেন, রিডিং, কিডস ও ভোকাবুলারি—যেকোনো বইয়ে ক্লিক করে আলাদা বিস্তারিত পেজে যান।</p>
      </div>
      <BookGridClient books={books} />
    </section>
  );
}
