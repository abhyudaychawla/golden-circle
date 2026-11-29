import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { checkLogin, createSession, COOKIE } from "@/lib/session";

export async function POST(request: Request) {
  const { username, password } = await request.json().catch(() => ({}));
  const admin = typeof username === "string" && typeof password === "string" ? checkLogin(username, password) : null;

  if (!admin) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const { value, maxAge } = await createSession(admin);
  const cookieStore = await cookies();
  cookieStore.set(COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge,
    path: "/",
  });

  return NextResponse.json({ success: true, tipster: admin.tipster });
}
