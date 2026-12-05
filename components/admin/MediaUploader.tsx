"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Copy,
  FileText,
  ImageIcon,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const accept =
  "image/png,image/jpeg,image/webp,image/avif,image/gif,image/svg+xml,application/pdf";

export function MediaUploader() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [uploadedUrl, setUploadedUrl] = useState("");
  const [uploadedName, setUploadedName] = useState("");
  const [uploadedType, setUploadedType] = useState("");
  const [copied, setCopied] = useState(false);

  async function upload(file: File) {
    if (pending) return;

    setPending(true);
    setError("");
    setUploadedUrl("");
    setUploadedName(file.name);
    setUploadedType(file.type);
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

  function handleFiles(files: FileList | null) {
    const file = files?.[0];
    if (file) void upload(file);
  }

  return (
    <section className="overflow-hidden rounded-[20px] border border-mist bg-white/65">
      <div className="p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink">
              Upload a file
            </h2>
            <p className="mt-1.5 max-w-xl text-sm leading-6 text-slate">
              Project screenshots, certificate images, PDFs, or the CV. Files are
              stored in Cloudinary under{" "}
              <span className="font-mono text-xs">
                eman-ryan-portfolio/uploads/
              </span>
              .
            </p>
          </div>
          <span className="inline-flex min-h-8 items-center rounded-full border border-mist bg-ivory/70 px-2.5 text-[0.65rem] font-medium text-slate">
            8 MB max
          </span>
        </div>

        <div
          onDragEnter={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={(event) => {
            if (event.currentTarget.contains(event.relatedTarget as Node)) {
              return;
            }
            setDragging(false);
          }}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            handleFiles(event.dataTransfer.files);
          }}
          className={cn(
            "mt-5 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed px-5 py-8 text-center transition-colors",
            dragging
              ? "border-brand bg-iris-soft/70"
              : "border-mist bg-ivory/45 hover:border-brand/30 hover:bg-white/70",
          )}
        >
          <span
            className={cn(
              "flex size-11 items-center justify-center rounded-full border transition-colors",
              dragging
                ? "border-brand/30 bg-white text-brand"
                : "border-mist bg-white/80 text-brand",
            )}
          >
            {pending ? (
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
            ) : (
              <Upload className="size-5" aria-hidden="true" />
            )}
          </span>

          <div aria-live="polite">
            <p className="text-sm font-semibold text-ink">
              {pending
                ? `Uploading ${uploadedName}…`
                : dragging
                  ? "Drop the file to upload"
                  : "Choose a file or drag it here"}
            </p>
            <p className="mt-1 text-xs leading-5 text-slate">
              PNG, JPEG, WebP, AVIF, GIF, SVG, or PDF
            </p>
          </div>

          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={pending}
            onClick={() => inputRef.current?.click()}
          >
            <ImageIcon className="size-3.5" aria-hidden="true" />
            {pending ? "Uploading" : "Choose file"}
          </Button>

          <input
            ref={inputRef}
            type="file"
            accept={accept}
            className="sr-only"
            aria-label="Upload a file"
            onChange={(event) => handleFiles(event.target.files)}
          />
        </div>

        {pending ? (
          <div
            className="mt-4 h-1.5 overflow-hidden rounded-full bg-iris-soft"
            role="status"
            aria-label="Upload in progress"
          >
            <div className="h-full w-1/2 animate-pulse rounded-full bg-brand" />
          </div>
        ) : null}

        {error ? (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2 rounded-xl border border-coral/25 bg-white/70 px-3.5 py-3 text-sm leading-6 text-ink"
          >
            <X className="mt-1 size-4 shrink-0 text-coral" aria-hidden="true" />
            <p>{error}</p>
          </div>
        ) : null}
      </div>

      {uploadedUrl ? (
        <div className="border-t border-mist bg-iris-soft/40 p-5 md:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-brand/15 bg-white">
                {uploadedType.startsWith("image/") ? (
                  <Image
                    src={uploadedUrl}
                    alt=""
                    width={40}
                    height={40}
                    unoptimized
                    className="size-10 object-cover"
                  />
                ) : (
                  <FileText className="size-5 text-brand" aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0">
                <p
                  className="flex items-center gap-1.5 text-sm font-semibold text-ink"
                  aria-live="polite"
                >
                  <CheckCircle2
                    className="size-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  File uploaded
                </p>
                <p className="mt-0.5 truncate text-xs text-slate">
                  {uploadedName}
                </p>
              </div>
            </div>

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
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-brand/20 bg-white/80 px-3.5 text-xs font-semibold text-brand transition-colors hover:border-brand/40 hover:bg-white"
            >
              <Copy className="size-3.5" aria-hidden="true" />
              {copied ? "Copied" : "Copy URL"}
            </button>
          </div>

          <p className="mt-3 break-all rounded-xl border border-brand/10 bg-white/60 px-2.5 py-2 font-mono text-[0.65rem] leading-5 text-slate">
            {uploadedUrl}
          </p>
          <p className="mt-2 text-[0.68rem] leading-5 text-slate">
            The media library may take a moment to update after upload. Paste the
            URL into a project, certification, or the site profile.
          </p>
        </div>
      ) : null}
    </section>
  );
}
