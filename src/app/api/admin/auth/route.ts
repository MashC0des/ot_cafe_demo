import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getAuthenticatedAdmin,
  validateCredentials,
} from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function GET() {
  const adminId = await getAuthenticatedAdmin();
  if (!adminId) {
    return NextResponse.json({ authenticated: false }, { status: 200 });
  }
  return NextResponse.json({ authenticated: true, adminId }, { status: 200 });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const adminId = String(body.adminId ?? "");
    const password = String(body.password ?? "");

    if (!validateCredentials(adminId, password)) {
      return NextResponse.json(
        { error: "Invalid Admin ID or Password." },
        { status: 401 }
      );
    }

    const token = createSessionToken(adminId.trim());
    const response = NextResponse.json({
      authenticated: true,
      adminId: adminId.trim(),
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24, // 24 hours
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Invalid login request." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
