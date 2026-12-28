import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const all = new URL(req.url).searchParams.get("all") === "1";
  const admin = all ? await requireAdmin() : null;
  const where = (all && admin) ? {} : { status: "Publish" };
  const pages = await prisma.landingPage.findMany({ where, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ pages });
}

export async function POST(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const d = await req.json();
  const slug = String(d.slug || "").trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-") || ("lp-" + Date.now());
  const page = await prisma.landingPage.create({
    data: {
      slug,
      title: String(d.title || "").trim(),
      subtitle: String(d.subtitle || ""),
      badge: String(d.badge || "বিশেষ অফার"),
      price: Number(d.price || 0),
      oldPrice: Number(d.oldPrice || 0),
      btnText: String(d.btnText || "এখনই শুরু করুন"),
      btnUrl: String(d.btnUrl || "/courses"),
      videoUrl: String(d.videoUrl || ""),
      bannerImg: String(d.bannerImg || ""),
      features: Array.isArray(d.features) ? d.features : [],
      status: String(d.status || "Publish"),
    },
  });
  return NextResponse.json({ ok: true, page });
}

export async function DELETE(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.landingPage.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
