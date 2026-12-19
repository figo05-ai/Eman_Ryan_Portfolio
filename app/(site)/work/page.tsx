import type { Metadata } from "next";
import { PageHero } from "@/components/content/PageHero";
import { WorkExplorer } from "@/components/work/WorkExplorer";
import { countProjectsByCategory, isProjectCategory } from "@/lib/content/filters";
import { getProjects } from "@/lib/content/repository";
import type { ProjectCategory } from "@/lib/content/schema";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Cloud & DevSecOps Projects",
  description:
    "Selected cloud, DevSecOps, and infrastructure case studies: production systems, live demos, and engineering labs.",
  path: "/work",
});

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const projects = await getProjects();
  const counts = countProjectsByCategory(projects);

  const typeParam = firstParam(params.type);
  const initialCategory: ProjectCategory | "all" =
    typeParam && isProjectCategory(typeParam) ? typeParam : "all";
  const initialQuery = firstParam(params.q) ?? "";
  const initialTag = firstParam(params.tag) ?? null;

  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title={
          <>
            Work that has to survive contact with reality.
          </>
        }
        intro="Production systems, live demos, and engineering labs. The label matters; the evidence matters more. Every card opens a case study."
        aside={
          <div className="flex flex-wrap gap-2 text-xs text-slate">
            <span className="rounded-full border border-mist bg-white/70 px-3 py-1.5">
              {counts.all} case studies
            </span>
            <span className="rounded-full border border-mist bg-white/70 px-3 py-1.5">
              {counts.production} production
            </span>
            <span className="rounded-full border border-mist bg-white/70 px-3 py-1.5">
              {counts["live-demo"]} live demos
            </span>
            <span className="rounded-full border border-mist bg-white/70 px-3 py-1.5">
              {counts.lab} labs
            </span>
          </div>
        }
      />

      <div className="container-page py-10 md:py-14">
        <dl className="grid gap-4 border-b border-mist pb-8 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
              Production
            </dt>
            <dd className="mt-1.5 text-sm leading-6 text-slate">
              Real client delivery, documented scope, owner-approved details.
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
              Live demo
            </dt>
            <dd className="mt-1.5 text-sm leading-6 text-slate">
              Production-style builds in a demo environment, not client
              production.
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
              Lab
            </dt>
            <dd className="mt-1.5 text-sm leading-6 text-slate">
              Training exercises and focused experiments. Labeled as labs.
            </dd>
          </div>
        </dl>

        <h2 className="sr-only">Project archive</h2>
        <div className="mt-8">
          <WorkExplorer
            projects={projects}
            initialCategory={initialCategory}
            initialQuery={initialQuery}
            initialTag={initialTag}
          />
        </div>
      </div>
    </>
  );
}
