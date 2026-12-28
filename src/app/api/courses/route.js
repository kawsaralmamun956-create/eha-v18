import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const all = new URL(req.url).searchParams.get("all") === "1";
  const admin = all ? await requireAdmin() : null;
  const where = (all && admin) ? {} : { status: "Publish" };
  const courses = await prisma.course.findMany({ where, orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] });
  return NextResponse.json({ courses });
}

export async function POST(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const d = await req.json();
  const slug = String(d.slug || d.title || "").trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "") || ("course-" + Date.now());
  const course = await prisma.course.create({
    data: {
      slug,
      title: String(d.title || "").trim(),
      category: String(d.category || "Live Course"),
      instructor: String(d.instructor || "কাওসার আল মামুন"),
      schedule: String(d.schedule || ""),
      price: Number(d.price || 0),
      oldPrice: Number(d.oldPrice || 0),
      thumbnail: String(d.thumbnail || ""),
      videoUrl: String(d.videoUrl || ""),
      shortDesc: String(d.shortDesc || ""),
      fullDesc: String(d.fullDesc || ""),
      learningScopes: Array.isArray(d.learningScopes) ? d.learningScopes : [],
      status: String(d.status || "Publish"),
    },
  });
  return NextResponse.json({ ok: true, course });
}

export async function PUT(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const d = await req.json();
  if (!d.id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  const course = await prisma.course.update({
    where: { id: d.id },
    data: {
      title: String(d.title || "").trim(),
      category: String(d.category || "Live Course"),
      instructor: String(d.instructor || "কাওসার আল মামুন"),
      schedule: String(d.schedule || ""),
      price: Number(d.price || 0),
      oldPrice: Number(d.oldPrice || 0),
      thumbnail: String(d.thumbnail || ""),
      videoUrl: String(d.videoUrl || ""),
      shortDesc: String(d.shortDesc || ""),
      fullDesc: String(d.fullDesc || ""),
      learningScopes: Array.isArray(d.learningScopes) ? d.learningScopes : [],
      status: String(d.status || "Publish"),
    },
  });
  return NextResponse.json({ ok: true, course });
}

export async function DELETE(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.course.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
