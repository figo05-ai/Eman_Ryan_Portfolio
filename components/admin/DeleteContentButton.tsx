"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import { deleteContentAction } from "@/app/admin/(protected)/actions";

export function DeleteContentButton({
  collection,
  id,
  label,
}: {
  collection: string;
  id: string;
  label: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  function remove() {
    if (
      !window.confirm(
        `Delete "${label}" permanently? This cannot be undone.`,
      )
    ) {
      return;
    }

    setError("");
    startTransition(async () => {
      const result = await deleteContentAction({ collection, id });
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
        className="inline-flex min-h-11 items-center gap-1 rounded-full border border-mist bg-white/60 px-3 text-[0.7rem] font-medium text-slate transition-colors hover:border-coral/40 hover:text-ink disabled:opacity-50 sm:min-h-9 sm:px-2.5"
      >
        {pending ? (
          <Loader2 className="size-3 animate-spin" aria-hidden="true" />
        ) : (
          <Trash2 className="size-3" aria-hidden="true" />
        )}
        Delete
      </button>
      {error ? (
        <span className="max-w-[12rem] text-[0.65rem] leading-4 text-danger">
          {error}
        </span>
      ) : null}
    </span>
  );
}
