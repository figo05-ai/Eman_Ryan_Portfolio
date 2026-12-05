"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Braces,
  CheckCircle2,
  Loader2,
  Save,
  Trash2,
} from "lucide-react";
import {
  deleteContentAction,
  saveContentAction,
} from "@/app/admin/(protected)/actions";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function AdminJsonEditor({
  collection,
  id: initialId,
  initialJson,
  isNew,
  publicPath,
  canDelete,
}: {
  collection: string;
  id: string;
  initialJson: string;
  isNew: boolean;
  publicPath?: string | null;
  canDelete: boolean;
}) {
  const router = useRouter();
  const [documentId, setDocumentId] = useState(initialId);
  const [json, setJson] = useState(initialJson);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function formatJson() {
    setError("");
    try {
      setJson(JSON.stringify(JSON.parse(json), null, 2));
      setMessage("JSON formatted.");
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Invalid JSON.",
      );
    }
  }

  function save() {
    setError("");
    setMessage("");

    startTransition(async () => {
      const result = await saveContentAction({
        collection,
        id: documentId,
        json,
        isNew,
      });

      if (!result.ok) {
        setError(result.error ?? "The document could not be saved.");
        return;
      }

      setMessage("Saved. The public site has been revalidated.");

      if (isNew) {
        router.replace(`/admin/content/${collection}/${documentId}`);
      }
      router.refresh();
    });
  }

  function remove() {
    if (
      !window.confirm(
        "Delete this document permanently? This cannot be undone.",
      )
    ) {
      return;
    }

    setError("");
    setMessage("");

    startTransition(async () => {
      const result = await deleteContentAction({
        collection,
        id: documentId,
      });

      if (!result.ok) {
        setError(result.error ?? "The document could not be deleted.");
        return;
      }

      router.replace(`/admin/content/${collection}`);
      router.refresh();
    });
  }

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-8">
        <div className="rounded-[24px] border border-mist bg-white/65 p-4 md:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">
                Document JSON
              </p>
              <p className="mt-1 text-xs text-slate">
                This is the complete Firestore object. IDs control public URLs.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={formatJson}
                className={buttonClasses({
                  variant: "secondary",
                  size: "sm",
                })}
              >
                <Braces className="size-3.5" aria-hidden="true" />
                Format
              </button>
              <button
                type="button"
                onClick={save}
                disabled={pending}
                className={buttonClasses({ size: "sm" })}
              >
                {pending ? (
                  <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Save className="size-3.5" aria-hidden="true" />
                )}
                {pending ? "Saving" : "Save"}
              </button>
            </div>
          </div>

          {isNew ? (
            <div className="mt-4">
              <label
                htmlFor="admin-document-id"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-ink"
              >
                Document ID / slug
              </label>
              <input
                id="admin-document-id"
                value={documentId}
                onChange={(event) => setDocumentId(event.target.value)}
                className="min-h-11 w-full rounded-xl border border-mist bg-white/80 px-3.5 py-2.5 font-mono text-sm text-ink focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/20"
                placeholder="new-project"
              />
            </div>
          ) : (
            <p className="mt-4 font-mono text-xs text-slate">
              ID: <span className="text-ink">{documentId}</span>
            </p>
          )}

          <label htmlFor="admin-json" className="sr-only">
            Document JSON
          </label>
          <textarea
            id="admin-json"
            value={json}
            onChange={(event) => setJson(event.target.value)}
            spellCheck={false}
            className="mt-4 min-h-[58vh] w-full resize-y rounded-2xl border border-mist bg-[#FBFAF7] p-4 font-mono text-[0.76rem] leading-6 text-ink focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/20"
          />

          {error ? (
            <pre className="mt-3 max-h-48 overflow-auto whitespace-pre-wrap rounded-xl border border-coral/25 bg-coral/10 p-3 text-xs leading-5 text-ink">
              {error}
            </pre>
          ) : null}
          {message ? (
            <p
              className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-iris-soft px-3 py-1.5 text-xs font-medium text-brand"
              aria-live="polite"
            >
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
              {message}
            </p>
          ) : null}
        </div>
      </div>

      <aside className="space-y-4 lg:col-span-4">
        <div className="rounded-[24px] border border-mist bg-ivory/70 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">
            Publishing
          </p>
          <p className="mt-2 text-sm leading-6 text-slate">
            Edit <span className="font-mono text-xs">publishApproved</span> in
            the JSON to control whether this document appears on the public
            site. Preview builds still show drafts locally.
          </p>
          {publicPath ? (
            <a
              href={publicPath}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
            >
              View public page
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>

        <div className="rounded-[24px] border border-mist bg-white/60 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">
            Schema
          </p>
          <p className="mt-2 text-sm leading-6 text-slate">
            The server validates this JSON against the same schema used by the
            public site. Errors are shown before anything is written.
          </p>
        </div>

        {canDelete ? (
          <div className="rounded-[24px] border border-coral/25 bg-coral/10 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
              Danger zone
            </p>
            <p className="mt-2 text-sm leading-6 text-slate">
              Deleting removes the Firestore document immediately.
            </p>
            <button
              type="button"
              onClick={remove}
              disabled={pending}
              className={cn(
                "mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-full border border-coral/30 bg-white/60 px-3.5 text-xs font-semibold text-ink transition-colors hover:bg-white disabled:opacity-50",
              )}
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
              Delete document
            </button>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
