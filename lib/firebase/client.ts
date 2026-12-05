"use client";

const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
const emulatorHost = process.env.NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST;

export const firebaseClientConfigured = Boolean(apiKey);

export class AuthError extends Error {
  code: string;

  constructor(code: string) {
    super(code);
    this.name = "AuthError";
    this.code = code;
  }
}

type SignInResponse = {
  idToken?: string;
  error?: { message?: string };
};

export async function signInWithEmailPassword(
  email: string,
  password: string,
): Promise<string> {
  if (!apiKey) {
    throw new AuthError("AUTH_NOT_CONFIGURED");
  }

  const baseUrl = emulatorHost
    ? `${emulatorHost.replace(/\/$/, "")}/identitytoolkit.googleapis.com/v1`
    : "https://identitytoolkit.googleapis.com/v1";

  const response = await fetch(
    `${baseUrl}/accounts:signInWithPassword?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        password,
        returnSecureToken: true,
      }),
    },
  );

  const payload = (await response.json().catch(() => null)) as
    | SignInResponse
    | null;

  if (!response.ok || !payload?.idToken) {
    throw new AuthError(payload?.error?.message ?? "AUTH_FAILED");
  }

  return payload.idToken;
}
