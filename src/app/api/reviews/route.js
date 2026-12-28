import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const all = new URL(req.url).searchParams.get("all") === "1";
  const admin = all ? await requireAdmin() : null;
  const where = (all && admin) ? {} : { status: "Publish" };
  const reviews = await prisma.review.findMany({ where, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ reviews });
}

export async function POST(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const d = await req.json();
  const review = await prisma.review.create({
    data: {
      name: String(d.name || "").trim(),
      batch: String(d.batch || ""),
      rating: Number(d.rating || 5),
      quote: String(d.quote || ""),
      videoUrl: String(d.videoUrl || ""),
      thumbnail: String(d.thumbnail || ""),
      status: String(d.status || "Publish"),
    },
  });
  return NextResponse.json({ ok: true, review });
}

export async function DELETE(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.review.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
