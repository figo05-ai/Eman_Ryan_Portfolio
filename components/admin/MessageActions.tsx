"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CheckCheck, Loader2, Mail, Trash2 } from "lucide-react";
import {
  deleteMessageAction,
  updateMessageStatusAction,
} from "@/app/admin/(protected)/actions";

export function MessageActions({
  id,
  email,
  status,
}: {
  id: string;
  email: string;
  status: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  function update(next: "read" | "replied") {
    setError("");
    startTransition(async () => {
      const result = await updateMessageStatusAction({ id, status: next });
      if (!result.ok) {
        setError(result.error ?? "Update failed.");
        return;
      }
      router.refresh();
    });
  }

  function remove() {
    if (!window.confirm("Delete this message permanently?")) return;
    setError("");
    startTransition(async () => {
      const result = await deleteMessageAction({ id });
      if (!result.ok) {
        setError(result.error ?? "Delete failed.");
        return;
      }
      router.refresh();
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {email ? (
        <a
          href={`mailto:${email}`}
          className="inline-flex min-h-9 items-center gap-1 rounded-full border border-mist bg-white/70 px-2.5 text-[0.7rem] font-medium text-slate transition-colors hover:border-brand/30 hover:text-ink"
        >
          <Mail className="size-3" aria-hidden="true" />
          Reply
        </a>
      ) : null}
      {status !== "read" ? (
        <button
          type="button"
          onClick={() => update("read")}
          disabled={pending}
          className="inline-flex min-h-9 items-center gap-1 rounded-full border border-mist bg-white/70 px-2.5 text-[0.7rem] font-medium text-slate transition-colors hover:border-brand/30 hover:text-ink disabled:opacity-50"
        >
          {pending ? (
            <Loader2 className="size-3 animate-spin" aria-hidden="true" />
          ) : (
            <CheckCheck className="size-3" aria-hidden="true" />
          )}
          Mark read
        </button>
      ) : null}
      {status !== "replied" ? (
        <button
          type="button"
          onClick={() => update("replied")}
          disabled={pending}
          className="inline-flex min-h-9 items-center gap-1 rounded-full border border-brand/20 bg-iris-soft px-2.5 text-[0.7rem] font-medium text-brand transition-colors hover:bg-white disabled:opacity-50"
        >
          <CheckCheck className="size-3" aria-hidden="true" />
          Replied
        </button>
      ) : null}
      <button
        type="button"
        onClick={remove}
        disabled={pending}
        className="inline-flex min-h-9 items-center gap-1 rounded-full border border-mist bg-white/70 px-2.5 text-[0.7rem] font-medium text-slate transition-colors hover:border-coral/40 hover:text-ink disabled:opacity-50"
      >
        <Trash2 className="size-3" aria-hidden="true" />
        Delete
      </button>
      {error ? (
        <span className="text-[0.65rem] text-danger">{error}</span>
      ) : null}
    </div>
  );
}
