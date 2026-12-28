import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const all = new URL(req.url).searchParams.get("all") === "1";
  const admin = all ? await requireAdmin() : null;
  const where = (all && admin) ? {} : { status: "Publish" };
  const pdfs = await prisma.pdfItem.findMany({ where, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ pdfs });
}

export async function POST(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const d = await req.json();
  const slug = String(d.slug || d.title || "").trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "") || ("pdf-" + Date.now());
  const pdf = await prisma.pdfItem.create({
    data: {
      slug,
      title: String(d.title || "").trim(),
      category: String(d.category || "স্টাডি রুটিন"),
      author: String(d.author || "Hafez Kawsar"),
      price: Number(d.price || 0),
      oldPrice: Number(d.oldPrice || 0),
      coverImage: String(d.coverImage || ""),
      fileUrl: String(d.fileUrl || ""),
      previewImages: Array.isArray(d.previewImages) ? d.previewImages : [],
      shortDesc: String(d.shortDesc || ""),
      fullDesc: String(d.fullDesc || ""),
      status: String(d.status || "Publish"),
    },
  });
  return NextResponse.json({ ok: true, pdf });
}

export async function PUT(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const d = await req.json();
  if (!d.id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  const pdf = await prisma.pdfItem.update({
    where: { id: d.id },
    data: {
      title: String(d.title || "").trim(),
      category: String(d.category || "স্টাডি রুটিন"),
      author: String(d.author || "Hafez Kawsar"),
      price: Number(d.price || 0),
      oldPrice: Number(d.oldPrice || 0),
      coverImage: String(d.coverImage || ""),
      fileUrl: String(d.fileUrl || ""),
      previewImages: Array.isArray(d.previewImages) ? d.previewImages : [],
      shortDesc: String(d.shortDesc || ""),
      fullDesc: String(d.fullDesc || ""),
      status: String(d.status || "Publish"),
    },
  });
  return NextResponse.json({ ok: true, pdf });
}

export async function DELETE(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.pdfItem.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
