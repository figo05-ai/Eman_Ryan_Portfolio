import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectCard } from "@/components/work/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Project } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

export function FeaturedWork({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;

  const spans = [
    "lg:col-span-7",
    "lg:col-span-5",
    "lg:col-span-12",
  ];

  return (
    <section id="work" className="container-page section scroll-mt-24">
      <SectionHeading
        eyebrow="01 — Selected work"
        title="A few systems worth explaining."
        intro="A migration, a production platform on AWS, and a containerized API. Each card is labeled for what it is — no live uptime claims, no invented numbers."
        action={
          <Link
            href="/work"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-mist bg-white/70 px-4 text-sm font-semibold text-ink transition-colors hover:border-brand/30 hover:bg-white"
          >
            View all work
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        }
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {projects.slice(0, 3).map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            variant={index === 2 ? "wide" : "default"}
            revealDelay={index * 80}
            className={cn(spans[index], index === 2 && "mt-2")}
          />
        ))}
      </div>
    </section>
  );
}
