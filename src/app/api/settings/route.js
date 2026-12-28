import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const row = await prisma.siteSetting.findUnique({ where: { key: "site_config" } });
  return NextResponse.json({ config: row?.value || {} });
}

export async function PUT(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const row = await prisma.siteSetting.upsert({
    where: { key: "site_config" },
    update: { value: body },
    create: { key: "site_config", value: body },
  });
  return NextResponse.json({ ok: true, config: row.value });
}
