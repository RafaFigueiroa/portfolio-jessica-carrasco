import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, checkAdminCredentials, createAdminSession, credentialsConfigured } from "@/app/lib/admin-auth";

export async function POST(request: Request) {
  if (!credentialsConfigured()) {
    return NextResponse.json({ error: "Admin login is not configured." }, { status: 503 });
  }
  let body: { username?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (typeof body.username !== "string" || typeof body.password !== "string" || body.username.length > 200 || body.password.length > 1000) {
    return NextResponse.json({ error: "Invalid username or password." }, { status: 401 });
  }
  if (!checkAdminCredentials(body.username, body.password)) {
    return NextResponse.json({ error: "Invalid username or password." }, { status: 401 });
  }

  const session = createAdminSession();
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_SESSION_COOKIE, session.value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: session.maxAge,
  });
  return response;
}
