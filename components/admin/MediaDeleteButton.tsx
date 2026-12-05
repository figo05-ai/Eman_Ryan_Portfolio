"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import { deleteMediaAction } from "@/app/admin/(protected)/actions";

export function MediaDeleteButton({
  path,
  resourceType,
}: {
  path: string;
  resourceType: "image" | "raw";
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  function remove() {
    if (!window.confirm("Delete this file from Firebase Storage?")) return;
    setError("");
    startTransition(async () => {
      const result = await deleteMediaAction({ path, resourceType });
      if (!result.ok) {
        setError(result.error ?? "Delete failed.");
        return;
      }
      router.refresh();
    });
  }

  return (
    <span className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={remove}
        disabled={pending}
        className="inline-flex min-h-9 items-center gap-1 rounded-full border border-mist bg-white/60 px-2.5 text-[0.7rem] font-medium text-slate transition-colors hover:border-coral/40 hover:text-ink disabled:opacity-50"
      >
        {pending ? (
          <Loader2 className="size-3 animate-spin" aria-hidden="true" />
        ) : (
          <Trash2 className="size-3" aria-hidden="true" />
        )}
        Delete
      </button>
      {error ? (
        <span className="text-[0.65rem] text-danger">{error}</span>
      ) : null}
    </span>
  );
}
