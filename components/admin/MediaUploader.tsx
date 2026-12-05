"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, Loader2, Upload } from "lucide-react";

export function MediaUploader() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [uploadedUrl, setUploadedUrl] = useState("");
  const [copied, setCopied] = useState(false);

  async function upload(file: File) {
    setPending(true);
    setError("");
    setUploadedUrl("");
    setCopied(false);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const payload = (await response.json().catch(() => null)) as
        | { url?: string; error?: string }
        | null;

      if (!response.ok || !payload?.url) {
        setError(payload?.error ?? "Upload failed.");
        return;
      }

      setUploadedUrl(payload.url);
      // Cloudinary indexing can lag by a moment; refresh now and again shortly.
      router.refresh();
      window.setTimeout(() => router.refresh(), 2000);
    } catch {
      setError("Upload failed. Check the connection and try again.");
    } finally {
      setPending(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="rounded-[24px] border border-mist bg-white/65 p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">
        Upload a file
      </p>
      <p className="mt-1.5 text-sm leading-6 text-slate">
        PNG, JPEG, WebP, SVG, or PDF, up to 8 MB. The file is stored in
        Cloudinary under{" "}
        <span className="font-mono text-xs">eman-ryan-portfolio/uploads/</span>.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/svg+xml,application/pdf"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void upload(file);
          }}
          className="block w-full max-w-md text-sm text-slate file:mr-3 file:min-h-10 file:rounded-full file:border-0 file:bg-brand file:px-4 file:text-sm file:font-semibold file:text-white hover:file:bg-brand-hover"
        />
        <span className="inline-flex min-h-10 items-center gap-1.5 text-xs text-slate">
          {pending ? (
            <>
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
              Uploading
            </>
          ) : (
            <>
              <Upload className="size-3.5" aria-hidden="true" />
              Ready
            </>
          )}
        </span>
      </div>

      {error ? (
        <p className="mt-3 rounded-xl border border-coral/25 bg-coral/10 px-3 py-2 text-sm text-ink">
          {error}
        </p>
      ) : null}

      {uploadedUrl ? (
        <div className="mt-4 rounded-xl border border-brand/20 bg-iris-soft p-3">
          <p className="text-xs font-semibold text-brand">File uploaded</p>
          <p className="mt-1 break-all font-mono text-[0.7rem] text-slate">
            {uploadedUrl}
          </p>
          <p className="mt-1 text-[0.68rem] leading-5 text-slate">
            The media library may take a moment to update after upload.
          </p>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(uploadedUrl);
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1800);
              } catch {
                setCopied(false);
              }
            }}
            className="mt-2 inline-flex min-h-9 items-center gap-1 rounded-full border border-brand/20 bg-white/70 px-3 text-xs font-semibold text-brand"
          >
            <Copy className="size-3" aria-hidden="true" />
            {copied ? "Copied" : "Copy URL"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
