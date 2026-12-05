"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { togglePublishAction } from "@/app/admin/(protected)/actions";

export function PublishToggle({
  collection,
  id,
  published,
}: {
  collection: string;
  id: string;
  published: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [current, setCurrent] = useState(published);

  function toggle() {
    const next = !current;
    setCurrent(next);
    startTransition(async () => {
      const result = await togglePublishAction({
        collection,
        id,
        publish: next,
      });
      if (!result.ok) {
        setCurrent(!next);
        return;
      }
      router.refresh();
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={pending}
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 text-[0.7rem] font-medium transition-colors disabled:opacity-50 sm:min-h-9 sm:px-2.5 ${
        current
          ? "border-brand/20 bg-iris-soft text-brand"
          : "border-mist bg-white/60 text-slate hover:text-ink"
      }`}
    >
      {pending ? (
        <Loader2 className="size-3 animate-spin" aria-hidden="true" />
      ) : (
        <span
          className={`size-1.5 rounded-full ${
            current ? "bg-brand" : "bg-slate/50"
          }`}
          aria-hidden="true"
        />
      )}
      {current ? "Published" : "Draft"}
    </button>
  );
}
