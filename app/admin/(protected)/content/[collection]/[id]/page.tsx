import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AdminJsonEditor } from "@/components/admin/AdminJsonEditor";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import {
  adminCollections,
  isAdminCollection,
} from "@/lib/admin/collections";
import { getAdminDocument } from "@/lib/admin/data";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string; id: string }>;
}): Promise<Metadata> {
  const { collection } = await params;
  return {
    title: isAdminCollection(collection)
      ? `Edit ${adminCollections[collection].singular}`
      : "Edit document",
  };
}

export default async function AdminEditDocumentPage({
  params,
}: {
  params: Promise<{ collection: string; id: string }>;
}) {
  const { collection, id } = await params;
  if (!isAdminCollection(collection)) notFound();
  if (collection === "site" && id !== "profile") notFound();

  const config = adminCollections[collection];
  const document = await getAdminDocument(collection, id);
  if (!document) notFound();

  const publicPath = config.publicPath(id);

  return (
    <div>
      <AdminPageHeader
        eyebrow="Content"
        title={`Edit ${config.singular}`}
        intro={`Document ID: ${id}. Edit the JSON, save, and the public routes are revalidated immediately.`}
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
        <AdminJsonEditor
          collection={collection}
          id={id}
          initialJson={JSON.stringify(document, null, 2)}
          isNew={false}
          canDelete={config.idMode !== "fixed"}
          publicPath={publicPath}
        />
      </div>
    </div>
  );
}
