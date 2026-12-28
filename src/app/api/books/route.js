import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const all = new URL(req.url).searchParams.get("all") === "1";
  const admin = all ? await requireAdmin() : null;
  const where = (all && admin) ? {} : { status: "Publish" };
  const books = await prisma.book.findMany({ where, orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] });
  return NextResponse.json({ books });
}

export async function POST(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const d = await req.json();
  const slug = String(d.slug || d.title || "").trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "") || ("book-" + Date.now());
  const book = await prisma.book.create({
    data: {
      slug,
      title: String(d.title || "").trim(),
      author: String(d.author || "Hafez Kawsar (কাওসার আল মামুন)"),
      category: String(d.category || "Spoken"),
      badge: String(d.badge || ""),
      price: Number(d.price || 500),
      oldPrice: Number(d.oldPrice || 0),
      edition: String(d.edition || "১ম সংস্করণ"),
      pages: String(d.pages || "২০০ পৃষ্ঠা"),
      stock: Number(d.stock ?? 50),
      coverImage: String(d.coverImage || ""),
      description: String(d.description || ""),
      highlights: Array.isArray(d.highlights) ? d.highlights : [],
      chapters: Array.isArray(d.chapters) ? d.chapters : [],
      status: String(d.status || "Publish"),
    },
  });
  return NextResponse.json({ ok: true, book });
}

export async function PUT(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const d = await req.json();
  if (!d.id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  const book = await prisma.book.update({
    where: { id: d.id },
    data: {
      title: String(d.title || "").trim(),
      author: String(d.author || "Hafez Kawsar (কাওসার আল মামুন)"),
      category: String(d.category || "Spoken"),
      badge: String(d.badge || ""),
      price: Number(d.price || 500),
      oldPrice: Number(d.oldPrice || 0),
      edition: String(d.edition || "১ম সংস্করণ"),
      pages: String(d.pages || "২০০ পৃষ্ঠা"),
      stock: Number(d.stock ?? 50),
      coverImage: String(d.coverImage || ""),
      description: String(d.description || ""),
      highlights: Array.isArray(d.highlights) ? d.highlights : [],
      chapters: Array.isArray(d.chapters) ? d.chapters : [],
      status: String(d.status || "Publish"),
    },
  });
  return NextResponse.json({ ok: true, book });
}

export async function DELETE(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.book.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
