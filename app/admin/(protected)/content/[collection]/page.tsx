import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Plus } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DeleteContentButton } from "@/components/admin/DeleteContentButton";
import { PublishToggle } from "@/components/admin/PublishToggle";
import {
  adminCollections,
  isAdminCollection,
} from "@/lib/admin/collections";
import { listAdminDocuments } from "@/lib/admin/data";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string }>;
}): Promise<Metadata> {
  const { collection } = await params;
  return {
    title: isAdminCollection(collection)
      ? adminCollections[collection].label
      : "Content",
  };
}

export default async function AdminCollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  if (!isAdminCollection(collection)) notFound();

  const config = adminCollections[collection];
  const result = await listAdminDocuments(collection);
  const isSite = collection === "site";

  return (
    <div>
      <AdminPageHeader
        eyebrow="Content"
        title={config.label}
        intro={
          isSite
            ? "Edit the single site profile that powers the header, footer, contact page, and about section."
            : config.supportsPublish
              ? `Add, edit, publish, or delete ${config.label.toLowerCase()} using the form editor.`
              : `Add, edit, or delete ${config.label.toLowerCase()} using the form editor.`
        }
        action={
          <div className="flex flex-wrap gap-2">
            <Link
              href="/admin/content"
              className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border border-mist bg-white/70 px-3.5 text-xs font-semibold text-slate transition-colors hover:border-brand/30 hover:text-ink sm:min-h-10"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Content
            </Link>
            {!isSite ? (
              <Link
                href={`/admin/content/${collection}/new`}
                className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-hover sm:min-h-10"
              >
                <Plus className="size-3.5" aria-hidden="true" />
                New {config.singular}
              </Link>
            ) : null}
          </div>
        }
      />

      {!result.configured ? (
        <div className="mt-6 rounded-2xl border border-coral/25 bg-white/70 px-4 py-3 text-sm leading-6 text-ink">
          Firestore is not configured. Add the Admin credentials before editing
          content.
        </div>
      ) : null}

      {result.documents.length ? (
        <ul className="mt-6 divide-y divide-mist rounded-[20px] border border-mist bg-white/60">
          {result.documents.map((document) => (
            <li
              key={document.id}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between md:p-5"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/admin/content/${collection}/${document.id}`}
                    className="text-sm font-semibold text-ink transition-colors hover:text-brand"
                  >
                    {document.title}
                  </Link>
                  {document.order !== null ? (
                    <span className="font-mono text-[0.65rem] text-slate">
                      order {document.order}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 font-mono text-[0.7rem] text-slate">
                  {document.id}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {config.supportsPublish &&
                document.publishApproved !== null ? (
                  <PublishToggle
                    collection={collection}
                    id={document.id}
                    published={document.publishApproved}
                  />
                ) : null}
                <Link
                  href={`/admin/content/${collection}/${document.id}`}
                  className="inline-flex min-h-11 items-center gap-1 rounded-full border border-mist bg-white/70 px-3 text-[0.7rem] font-medium text-slate transition-colors hover:border-brand/30 hover:text-ink sm:min-h-9 sm:px-2.5"
                >
                  Edit
                </Link>
                {config.publicPath(document.id) !== "/" ? (
                  <a
                    href={config.publicPath(document.id)}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-11 items-center gap-1 rounded-full border border-mist bg-white/70 px-3 text-[0.7rem] font-medium text-slate transition-colors hover:border-brand/30 hover:text-ink sm:min-h-9 sm:px-2.5"
                  >
                    View
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                ) : null}
                {!isSite ? (
                  <DeleteContentButton
                    collection={collection}
                    id={document.id}
                    label={document.title}
                  />
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-[20px] border border-dashed border-mist bg-white/50 px-6 py-14 text-center">
          <h2 className="text-xl font-semibold tracking-[-0.03em] text-ink">
            Nothing here yet.
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate">
            {isSite
              ? "Create the site profile document to edit the name, contact channels, and about copy."
              : "Create the first document, or seed the content from the versioned files."}
          </p>
          <Link
            href={
              isSite
                ? "/admin/content/site/new"
                : `/admin/content/${collection}/new`
            }
            className="mt-6 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            <Plus className="size-4" aria-hidden="true" />
            {isSite ? "Create site profile" : `New ${config.singular}`}
          </Link>
        </div>
      )}
    </div>
  );
}
