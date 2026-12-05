import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText, ImageIcon } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { CopyButton } from "@/components/content/CopyButton";
import { MediaDeleteButton } from "@/components/admin/MediaDeleteButton";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { listMedia } from "@/lib/admin/media";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Media",
};

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function AdminMediaPage() {
  const result = await listMedia();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Media"
        title="Files and screenshots."
        intro="Upload a CV, certificate PDF, or project screenshot, then use the URL in the matching form editor. Files live in Cloudinary under eman-ryan-portfolio/uploads/."
        action={
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-mist bg-white/70 px-3.5 text-xs font-semibold text-slate transition-colors hover:border-brand/30 hover:text-ink"
          >
            View site
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        }
      />

      <div className="mt-6">
        <MediaUploader />
      </div>

      {!result.configured ? (
        <div className="mt-6 rounded-2xl border border-coral/25 bg-white/70 px-4 py-3 text-sm leading-6 text-ink">
          Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME,
          CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to the environment.
        </div>
      ) : null}

      {result.items.length ? (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {result.items.map((item) => {
            const isImage = item.contentType.startsWith("image/");
            return (
              <li
                key={item.path}
                className="overflow-hidden rounded-[20px] border border-mist bg-white/65"
              >
                <div className="relative aspect-[4/3] bg-ivory">
                  {isImage ? (
                    <Image
                      src={item.url}
                      alt={item.name}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 text-slate">
                      <FileText className="size-10" aria-hidden="true" />
                      <span className="text-xs font-medium">PDF / file</span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="truncate text-sm font-semibold text-ink">
                    {item.name}
                  </p>
                  <p className="mt-1 text-[0.68rem] text-slate">
                    {item.contentType} · {formatBytes(item.size)}
                  </p>
                  <p className="mt-1 truncate font-mono text-[0.62rem] text-slate">
                    {item.path}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <CopyButton code={item.url} />
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex min-h-11 items-center gap-1 rounded-full border border-mist bg-white/60 px-3 text-[0.7rem] font-medium text-slate transition-colors hover:border-brand/30 hover:text-ink sm:min-h-9 sm:px-2.5"
                    >
                      <ImageIcon className="size-3" aria-hidden="true" />
                      Open
                    </a>
                    <MediaDeleteButton
                      path={item.path}
                      resourceType={item.resourceType}
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-6 rounded-[20px] border border-dashed border-mist bg-white/50 px-6 py-14 text-center">
          <h2 className="text-xl font-semibold tracking-[-0.03em] text-ink">
            No files yet.
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate">
            Upload a file above. The URL can be used in the site profile, a
            project&apos;s image fields, or a certification record.
          </p>
        </div>
      )}
    </div>
  );
}
