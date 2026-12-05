import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  FolderKanban,
  UserRound,
  Wrench,
} from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { adminCollections } from "@/lib/admin/collections";
import { getAdminCounts } from "@/lib/admin/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Content",
};

const icons = {
  projects: FolderKanban,
  certifications: Award,
  stories: BookOpen,
  skillGroups: Wrench,
  site: UserRound,
} as const;

export default async function AdminContentPage() {
  const counts = await getAdminCounts();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Content"
        title="Every public record, in one place."
        intro="Open a collection to add, edit, publish, or delete documents. The site profile is a single document; the rest are lists."
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Object.entries(adminCollections).map(([key, config]) => {
          const Icon = icons[key as keyof typeof icons];
          const href =
            key === "site"
              ? "/admin/content/site/profile"
              : `/admin/content/${key}`;
          const count = counts.counts[key] ?? 0;

          return (
            <Link
              key={key}
              href={href}
              className="group rounded-[24px] border border-mist bg-white/65 p-5 transition-colors hover:border-brand/30 hover:bg-white"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-iris-soft text-brand">
                  <Icon className="size-[18px]" aria-hidden="true" />
                </span>
                <span className="font-mono text-2xl font-semibold tabular-nums text-ink">
                  {count}
                </span>
              </div>
              <h2 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-ink">
                {config.label}
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-slate">
                {key === "site"
                  ? "Singleton profile, contact channels, CV, and about copy."
                  : config.supportsPublish
                    ? `Add, edit, publish, or delete ${config.label.toLowerCase()}.`
                    : `Add, edit, or delete ${config.label.toLowerCase()}.`}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                Open
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
