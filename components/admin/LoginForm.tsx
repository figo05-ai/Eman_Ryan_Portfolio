"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock, LogIn } from "lucide-react";
import {
  AuthError,
  firebaseClientConfigured,
  signInWithEmailPassword,
} from "@/lib/firebase/client";

export function LoginForm({
  serverConfigured,
}: {
  serverConfigured: boolean;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    setPending(true);
    try {
      const idToken = await signInWithEmailPassword(
        email.trim(),
        password,
      );

      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { error?: string }
        | null;

      if (!response.ok) {
        setError(
          payload?.error ??
            "The admin session could not be created.",
        );
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch (caught) {
      const code =
        caught instanceof AuthError
          ? caught.code
          : "AUTH_FAILED";

      if (
        code.includes("INVALID_LOGIN_CREDENTIALS") ||
        code.includes("EMAIL_NOT_FOUND") ||
        code.includes("INVALID_PASSWORD")
      ) {
        setError("Email or password is incorrect.");
      } else if (code.includes("TOO_MANY_ATTEMPTS_TRY_LATER")) {
        setError("Too many attempts. Try again later.");
      } else if (code === "AUTH_NOT_CONFIGURED") {
        setError("Firebase Auth is not configured.");
      } else {
        setError("Sign-in failed. Check the Firebase Auth configuration.");
      }
    } finally {
      setPending(false);
    }
  }

  if (!serverConfigured || !firebaseClientConfigured) {
    return (
      <div className="rounded-[20px] border border-coral/25 bg-white/70 p-5 text-sm leading-6 text-ink">
        <p className="font-semibold">Admin access is not configured yet.</p>
        <p className="mt-2 text-slate">
          Add the Firebase Admin credentials, the public Firebase client
          settings, and an admin email or claim before signing in.
        </p>
        <ul className="mt-3 space-y-1 font-mono text-[0.7rem] text-slate">
          <li>FIREBASE_PROJECT_ID / CLIENT_EMAIL / PRIVATE_KEY</li>
          <li>NEXT_PUBLIC_FIREBASE_API_KEY</li>
          <li>ADMIN_EMAILS (or an admin: true custom claim)</li>
        </ul>
        <p className="mt-3 text-xs text-slate">
          See <span className="font-mono">docs/ADMIN.md</span> for the setup
          sequence.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="admin-email"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-ink"
        >
          Email
        </label>
        <input
          id="admin-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="min-h-11 w-full rounded-xl border border-mist bg-white/80 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/20"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-ink"
        >
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="min-h-11 w-full rounded-xl border border-mist bg-white/80 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/20"
          placeholder="••••••••"
        />
      </div>

      {error ? (
        <p
          className="rounded-xl border border-coral/25 bg-white/70 px-3.5 py-2.5 text-sm leading-6 text-ink"
          aria-live="polite"
        >
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Signing in
          </>
        ) : (
          <>
            <LogIn className="size-4" aria-hidden="true" />
            Sign in
          </>
        )}
      </button>

      <p className="flex items-center justify-center gap-1.5 text-xs text-slate">
        <Lock className="size-3.5" aria-hidden="true" />
        Session cookie is HttpOnly and expires after five days.
      </p>
    </form>
  );
}
