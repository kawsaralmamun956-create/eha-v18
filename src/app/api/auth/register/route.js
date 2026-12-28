import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { signSession, COOKIE_NAME } from "@/lib/auth";

export async function POST(req) {
  try {
    const { name, email, phone, password } = await req.json();
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (!name || !cleanEmail || !password || String(password).length < 6) {
      return NextResponse.json({ error: "নাম, ইমেইল এবং কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন" }, { status: 400 });
    }
    const exists = await prisma.user.findUnique({ where: { email: cleanEmail } });
    if (exists) {
      return NextResponse.json({ error: "এই ইমেইলে আগেই অ্যাকাউন্ট আছে" }, { status: 409 });
    }
    const passwordHash = await bcrypt.hash(String(password), 10);
    const user = await prisma.user.create({
      data: { name: String(name).trim(), email: cleanEmail, phone: phone ? String(phone).trim() : null, passwordHash, role: "STUDENT" },
    });
    const token = await signSession({ id: user.id, name: user.name, email: user.email, role: user.role });
    const res = NextResponse.json({ ok: true, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (err) {
    console.error("[REGISTER]", err);
    return NextResponse.json({ error: "রেজিস্ট্রেশন ব্যর্থ হয়েছে" }, { status: 500 });
  }
}
