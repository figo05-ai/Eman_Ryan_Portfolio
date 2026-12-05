"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export function LogoutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function logout() {
    setPending(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.replace("/admin/login");
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <button
      type="button"
      onClick={logout}
      disabled={pending}
      className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border border-mist bg-white/70 px-3 text-xs font-semibold text-slate transition-colors hover:border-brand/30 hover:text-ink disabled:opacity-50 sm:min-h-10 sm:px-3.5"
    >
      <LogOut className="size-3.5" aria-hidden="true" />
      {pending ? "Signing out" : "Sign out"}
    </button>
  );
}
