import Link from "next/link";
import { ArrowUpRight, GitBranch, ShieldCheck, Waypoints } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pipeline = ["git push", "test", "build", "deploy"];

const principles = [
  {
    number: "01",
    title: "Design for clarity",
    description:
      "If the release path needs a paragraph of tribal knowledge, it is not finished.",
    project: {
      label: "Academy migration",
      href: "/work/academy-aws-contabo-migration",
    },
  },
  {
    number: "02",
    title: "Automate responsibly",
    description:
      "Pipelines should promote a known artifact, not rebuild hope on every deploy.",
    project: {
      label: "Hindrah edge delivery",
      href: "/work/hindrah-edge-delivery",
    },
  },
  {
    number: "03",
    title: "Secure by default",
    description:
      "Secrets stay out of images, rate limits sit at the edge, and backups get restored.",
    project: {
      label: "Skill-Up API hardening",
      href: "/work/skill-up-api-hardening",
    },
  },
];

export function HowIWork() {
  return (
    <section
      id="how-i-work"
      className="scroll-mt-24 border-y border-mist bg-iris-soft/45"
    >
      <div className="container-page section">
        <SectionHeading
          eyebrow="02 — How I work"
          title="Quiet systems. Deliberate delivery."
          intro="I optimize for the moment after the deploy: can it be explained, observed, and reversed?"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <div
            className="rounded-[30px] border border-white/80 bg-white/75 p-5 shadow-soft lg:col-span-7 lg:p-7"
            data-reveal
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate">
                A release path
              </p>
              <span className="rounded-full border border-mist bg-ivory/80 px-2.5 py-1 text-[0.65rem] font-medium text-slate">
                artifact-first
              </span>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4">
              {pipeline.map((step, index) => (
                <div key={step} className="relative">
                  <span className="flex size-9 items-center justify-center rounded-full border border-brand/20 bg-ivory text-xs font-semibold tabular-nums text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 font-mono text-xs text-slate">{step}</p>
                </div>
              ))}
            </div>

            <div className="pipeline-track mt-7 hidden h-px bg-mist sm:block">
              <span className="pipeline-dot" aria-hidden="true" />
            </div>

            <div className="mt-7 grid gap-4 border-t border-mist pt-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <GitBranch className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                <p className="text-sm leading-6 text-slate">
                  A known artifact and a visible check before anything reaches
                  the host.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                <p className="text-sm leading-6 text-slate">
                  A previous version retained, so rollback is a decision rather
                  than an investigation.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[30px] border border-white/50 bg-brand p-6 text-white lg:col-span-5 lg:p-8">
            <Waypoints className="size-8 text-white/85" aria-hidden="true" />
            <div className="mt-12">
              <p className="text-2xl font-medium leading-snug tracking-[-0.03em]">
                “A deployment is not finished when it works once. It is finished
                when the next person can see what changed and reverse it.”
              </p>
              <p className="mt-5 text-sm text-white/85">
                The standard behind the case studies.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-0 border-t border-brand/15 md:grid-cols-3 md:divide-x md:divide-brand/15">
          {principles.map((principle) => (
            <div key={principle.number} className="px-1 py-6 md:px-7 md:py-8">
              <p className="font-mono text-[0.68rem] text-brand">
                {principle.number}
              </p>
              <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-ink">
                {principle.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate">
                {principle.description}
              </p>
              <Link
                href={principle.project.href}
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand transition-colors hover:text-brand-hover"
              >
                Applied in {principle.project.label}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
