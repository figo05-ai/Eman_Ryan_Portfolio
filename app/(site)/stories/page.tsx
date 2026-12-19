import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/content/PageHero";
import { getProjects, getStories } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Engineer Stories",
  description:
    "Sanitized engineering stories from production troubleshooting, API hardening, and static delivery work by Eman Ryan.",
  path: "/stories",
});

export default async function StoriesPage() {
  const [stories, projects] = await Promise.all([
    getStories(),
    getProjects(),
  ]);
  const projectNames = new Map(
    projects.map((project) => [project.slug, project.title]),
  );

  return (
    <>
      <PageHero
        eyebrow="Engineer stories"
        title="Problems that taught me something."
        intro="Short, sanitized accounts of production problems and the decisions that followed. No client secrets, no invented metrics, no heroic endings."
        aside={
          <div className="rounded-2xl border border-mist bg-white/70 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
              What these are
            </p>
            <p className="mt-2 text-sm leading-6 text-slate">
              Incident notes with the names and private details removed. The
              lesson is part of the record.
            </p>
          </div>
        }
      />

      <div className="container-page py-10 md:py-14">
        {stories.length ? (
          <div className="mx-auto max-w-4xl space-y-6">
            {stories.map((story, index) => {
              const projectName = story.projectSlug
                ? projectNames.get(story.projectSlug)
                : undefined;

              return (
                <article
                  key={story.slug}
                  id={story.slug}
                  className="scroll-mt-28 rounded-[30px] border border-mist bg-white/70 p-6 md:p-9"
                  data-reveal
                  style={
                    {
                      "--reveal-delay": `${index * 70}ms`,
                    } as React.CSSProperties
                  }
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[0.68rem] text-brand">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full border border-coral/25 bg-white/70 px-2.5 py-1 text-[0.65rem] font-medium text-ink">
                      Sanitized incident note
                    </span>
                  </div>

                  <h2 className="section-title mt-4 text-2xl text-ink md:text-3xl">
                    {story.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-slate">
                    {story.summary}
                  </p>

                  <div className="mt-7 space-y-5">
                    {[
                      { label: "Problem", text: story.problem },
                      { label: "Decision", text: story.decision },
                      { label: "Outcome", text: story.outcome },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="grid gap-2 border-t border-mist pt-4 sm:grid-cols-[7rem_1fr] sm:gap-5"
                      >
                        <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-brand">
                          {item.label}
                        </p>
                        <p className="text-sm leading-7 text-slate">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 rounded-2xl border border-mist bg-ivory/70 p-4">
                    <p className="text-sm font-medium leading-6 text-ink">
                      “{story.lesson}”
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {story.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-mist bg-white/60 px-2.5 py-1 text-[0.7rem] font-medium text-slate"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {story.projectSlug && projectName ? (
                      <Link
                        href={`/work/${story.projectSlug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
                      >
                        Related project: {projectName}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </Link>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mx-auto max-w-2xl rounded-[30px] border border-dashed border-mist bg-white/50 px-6 py-16 text-center">
            <h2 className="text-xl font-semibold tracking-[-0.03em] text-ink">
              Stories are being reviewed.
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate">
              Sanitized incident notes will appear here after the owner approves
              the details.
            </p>
            <Link
              href="/work"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              View the case studies
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
