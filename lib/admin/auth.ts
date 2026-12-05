import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { DecodedIdToken } from "firebase-admin/auth";
import { getFirebaseAdmin } from "@/lib/firebase/admin";

export const SESSION_COOKIE = "__session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 5;

export type AdminSession = {
  uid: string;
  email?: string;
  token: DecodedIdToken;
};

type AdminIdentity = {
  email?: string;
  admin?: unknown;
};

export function adminEmails() {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminIdentity(identity: AdminIdentity) {
  if (identity.admin === true) return true;

  const email = identity.email?.toLowerCase();
  return Boolean(email && adminEmails().includes(email));
}

export function sessionCookieOptions() {
  const secure = (process.env.NEXT_PUBLIC_SITE_URL ?? "").startsWith(
    "https://",
  );

  return {
    httpOnly: true,
    secure,
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_MAX_AGE,
  };
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE)?.value;

  if (!sessionCookie) return null;

  const admin = getFirebaseAdmin();
  if (!admin) return null;

  try {
    const token = await admin.auth.verifySessionCookie(sessionCookie, true);
    if (!isAdminIdentity(token)) return null;

    return {
      uid: token.uid,
      email: token.email,
      token,
    };
  } catch {
    return null;
  }
}

export async function requireAdminPage(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}
