import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project, Story } from "@/lib/content/schema";

export function TechnicalStory({
  story,
  project,
}: {
  story: Story;
  project?: Project;
}) {
  return (
    <section id="stories" className="container-page section scroll-mt-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-4" data-reveal>
          <p className="eyebrow">
            <span className="signal-dot" aria-hidden="true" />
            03 — Engineer story
          </p>
          <h2 className="section-title mt-4 text-section text-ink">
            The fix is rarely just the fix.
          </h2>
          <p className="mt-5 max-w-sm text-base leading-7 text-slate">
            A short, sanitized account of a production problem and the decision
            that followed. No client secrets, no invented metrics.
          </p>
          <Link
            href={`/stories#${story.slug}`}
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
          >
            Read the story
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="lg:col-span-8" data-reveal style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
          <article className="rounded-[30px] border border-mist bg-white/70 p-6 shadow-soft md:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate">
                {story.title}
              </p>
              <span className="rounded-full border border-coral/25 bg-white/70 px-2.5 py-1 text-[0.65rem] font-medium text-ink">
                Sanitized incident note
              </span>
            </div>

            <div className="mt-7 space-y-6">
              {[
                { label: "Problem", text: story.problem },
                { label: "Decision", text: story.decision },
                { label: "Outcome", text: story.outcome },
              ].map((item) => (
                <div key={item.label} className="grid gap-2 sm:grid-cols-[7rem_1fr] sm:gap-5">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-brand">
                    {item.label}
                  </p>
                  <div className="relative border-l border-mist pl-4">
                    <span
                      className="absolute -left-[3.5px] top-2 size-1.5 rounded-full bg-coral"
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-7 text-slate">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-mist pt-5">
              <p className="max-w-xl text-sm font-medium leading-6 text-ink">
                “{story.lesson}”
              </p>
              {project ? (
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
                >
                  Open the case study
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
