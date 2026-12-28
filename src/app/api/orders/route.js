import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const orders = await prisma.order.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ orders });
}

export async function POST(req) {
  const d = await req.json();
  if (!d.customerName || !d.customerPhone || !d.itemTitle) {
    return NextResponse.json({ error: "নাম, মোবাইল নম্বর ও পণ্যের তথ্য দিন" }, { status: 400 });
  }
  const order = await prisma.order.create({
    data: {
      customerName: String(d.customerName).trim(),
      customerPhone: String(d.customerPhone).trim(),
      customerEmail: d.customerEmail ? String(d.customerEmail).trim() : null,
      address: d.address ? String(d.address).trim() : null,
      itemType: String(d.itemType || "BOOK"),
      itemId: String(d.itemId || ""),
      itemTitle: String(d.itemTitle),
      qty: Number(d.qty || 1),
      totalAmount: Number(d.totalAmount || 0),
      paymentMethod: String(d.paymentMethod || "COD"),
      paymentRef: d.paymentRef ? String(d.paymentRef).trim() : null,
    },
  });
  return NextResponse.json({ ok: true, order });
}
