import { NextResponse } from "next/server";
import {
  isAdminIdentity,
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  sessionCookieOptions,
} from "@/lib/admin/auth";
import { getFirebaseAdmin } from "@/lib/firebase/admin";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { idToken?: unknown }
    | null;
  const idToken = typeof body?.idToken === "string" ? body.idToken : null;

  if (!idToken) {
    return NextResponse.json(
      { error: "An ID token is required." },
      { status: 400 },
    );
  }

  const admin = getFirebaseAdmin();
  if (!admin) {
    return NextResponse.json(
      {
        error:
          "Firebase Admin is not configured. Add the server credentials first.",
      },
      { status: 503 },
    );
  }

  let decoded;
  try {
    decoded = await admin.auth.verifyIdToken(idToken);
  } catch {
    return NextResponse.json(
      { error: "The sign-in token is invalid or expired." },
      { status: 401 },
    );
  }

  if (!isAdminIdentity(decoded)) {
    return NextResponse.json(
      { error: "This account does not have admin access." },
      { status: 403 },
    );
  }

  try {
    const sessionCookie = await admin.auth.createSessionCookie(idToken, {
      expiresIn: SESSION_MAX_AGE * 1000,
    });

    const response = NextResponse.json({ ok: true });
    response.cookies.set(
      SESSION_COOKIE,
      sessionCookie,
      sessionCookieOptions(),
    );
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch {
    return NextResponse.json(
      { error: "The admin session could not be created." },
      { status: 500 },
    );
  }
}
