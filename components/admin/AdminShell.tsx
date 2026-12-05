import Link from "next/link";
import { AlertTriangle, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { AdminNav } from "@/components/admin/AdminNav";
import { LogoutButton } from "@/components/admin/LogoutButton";

export function AdminShell({
  email,
  children,
}: {
  email?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-ivory">
      <header className="sticky top-0 z-40 border-b border-mist bg-ivory/92 backdrop-blur-xl">
        <div className="container-page flex h-[72px] items-center gap-4">
          <Logo imageClassName="h-8" />
          <span className="rounded-full border border-brand/20 bg-iris-soft px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-brand">
            Admin
          </span>
          <div className="ml-2 hidden md:block">
            <AdminNav />
          </div>
          <div className="ml-auto flex items-center gap-3">
            {email ? (
              <span className="hidden max-w-[18rem] truncate text-xs text-slate lg:block">
                {email}
              </span>
            ) : null}
            <Link
              href="/"
              aria-label="View public site"
              className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border border-mist bg-white/70 px-3 text-xs font-semibold text-slate transition-colors hover:border-brand/30 hover:text-ink sm:min-h-10 sm:px-3.5"
            >
              <span className="hidden sm:inline">View site</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
            <LogoutButton />
          </div>
        </div>
        <div className="container-page pb-3 md:hidden">
          <AdminNav mobile />
        </div>
      </header>

      {process.env.CONTENT_SOURCE !== "firestore" ? (
        <div className="border-b border-coral/25 bg-white/70">
          <div className="container-page flex items-start gap-2 py-3 text-sm leading-6 text-ink">
            <AlertTriangle
              className="mt-0.5 size-4 shrink-0 text-coral"
              aria-hidden="true"
            />
            <p>
              Public content is still reading the local seed. Set{" "}
              <span className="font-mono text-xs">CONTENT_SOURCE=firestore</span>{" "}
              and restart so admin changes appear on the public site.
            </p>
          </div>
        </div>
      ) : null}

      <main className="container-page py-8 md:py-10">{children}</main>
    </div>
  );
}
