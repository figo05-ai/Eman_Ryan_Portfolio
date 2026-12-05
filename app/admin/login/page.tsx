import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { LoginForm } from "@/components/admin/LoginForm";
import { getAdminSession } from "@/lib/admin/auth";
import { getFirebaseAdmin } from "@/lib/firebase/admin";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin");

  const serverConfigured = Boolean(getFirebaseAdmin());

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden px-5 py-12">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_15%,rgba(237,233,255,0.85),transparent_42%),radial-gradient(circle_at_10%_85%,rgba(234,240,255,0.75),transparent_38%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-24 size-96 rounded-full border border-brand/10"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md">
        <div className="rounded-[30px] border border-mist bg-white/80 p-6 shadow-soft backdrop-blur-sm md:p-8">
          <Logo imageClassName="h-9" />
          <p className="mt-8 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-brand">
            Private area
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink">
            Admin access
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate">
            Sign in with the Firebase account that owns the admin allowlist or
            the <span className="font-mono text-xs">admin: true</span> claim.
          </p>

          <div className="mt-6">
            <LoginForm serverConfigured={serverConfigured} />
          </div>

          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-brand transition-colors hover:text-brand-hover"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to the public site
          </Link>
        </div>

        <p className="mt-5 text-center text-[0.7rem] leading-5 text-slate">
          This route is excluded from search engines and is not linked from the
          public navigation.
        </p>
      </div>
    </main>
  );
}
