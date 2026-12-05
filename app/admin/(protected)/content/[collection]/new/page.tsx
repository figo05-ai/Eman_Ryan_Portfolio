import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ContentEditor } from "@/components/admin/ContentEditor";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import {
  adminCollections,
  getNewTemplate,
  isAdminCollection,
} from "@/lib/admin/collections";
import { getAdminDocument } from "@/lib/admin/data";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string }>;
}): Promise<Metadata> {
  const { collection } = await params;
  return {
    title: isAdminCollection(collection)
      ? `New ${adminCollections[collection].singular}`
      : "New document",
  };
}

export default async function AdminNewDocumentPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  if (!isAdminCollection(collection)) notFound();

  const config = adminCollections[collection];
  const isSite = collection === "site";

  if (isSite) {
    const existing = await getAdminDocument("site", "profile");
    if (existing) redirect("/admin/content/site/profile");
  }

  const template = getNewTemplate(collection) as Record<string, unknown>;
  const initialId = isSite
    ? "profile"
    : typeof template.slug === "string"
      ? template.slug
      : typeof template.id === "string"
        ? template.id
        : "new-document";

  return (
    <div>
      <AdminPageHeader
        eyebrow="Content"
        title={`New ${config.singular}`}
        intro="Start from a pre-filled template, replace the placeholders, and save. The document ID becomes the URL slug where applicable."
        action={
          <Link
            href={`/admin/content/${collection}`}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-mist bg-white/70 px-3.5 text-xs font-semibold text-slate transition-colors hover:border-brand/30 hover:text-ink"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back
          </Link>
        }
      />

      <div className="mt-6">
        <ContentEditor
          collection={collection}
          id={initialId}
          initialData={template}
          isNew
          canDelete={false}
          publicPath={null}
        />
      </div>
    </div>
  );
}
