import type { Metadata } from "next";
import { PageHero } from "@/components/content/PageHero";
import { WorkExplorer } from "@/components/work/WorkExplorer";
import { getProjects } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Engineering Labs",
  description:
    "Engineering labs: smaller, timeboxed exercises in CI/CD, containers, Terraform, and Linux. No production claims.",
  path: "/labs",
});

export default async function LabsPage() {
  const projects = await getProjects();
  const labs = projects.filter((project) => project.category === "lab");

  return (
    <>
      <PageHero
        eyebrow="Engineering labs"
        title="Smaller builds. Sharper fundamentals."
        intro="Timeboxed exercises in containers, CI/CD, Terraform, and Linux. A lab is not a production claim; it is a recorded attempt to understand the mechanism."
        aside={
          <div className="rounded-2xl border border-mist bg-white/70 p-4 text-sm leading-6 text-slate">
            <p className="font-semibold text-ink">What counts as a lab</p>
            <p className="mt-1.5">
              A focused scope, a reproducible repository when possible, and an
              honest label. Simulated stages stay simulated.
            </p>
          </div>
        }
      />

      <div className="container-page py-10 md:py-14">
        <h2 className="sr-only">Lab archive</h2>
        <WorkExplorer
          projects={labs}
          lockedCategory="lab"
          showCategoryFilters={false}
        />
      </div>
    </>
  );
}
