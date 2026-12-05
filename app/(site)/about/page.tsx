import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { MonogramPortrait } from "@/components/about/MonogramPortrait";
import { JourneyTimeline } from "@/components/content/JourneyTimeline";
import { PageHero } from "@/components/content/PageHero";
import { SkillGroups } from "@/components/content/SkillGroups";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { journey } from "@/content/journey";
import {
  getProjects,
  getSiteProfile,
  getSkillGroups,
} from "@/lib/content/repository";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "About",
  description:
    "Eman Ryan is a Cloud & DevSecOps Engineer working across AWS, Linux, containers, CI/CD, runtime security, and observability.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    number: "01",
    title: "Clarity over cleverness",
    description:
      "A system that can be explained is easier to operate, review, and hand over. The clever version is only better if it survives that test.",
  },
  {
    number: "02",
    title: "Reversibility over speed",
    description:
      "A fast release with no rollback path is a liability. Promote a known artifact, keep the previous one, and make the return deliberate.",
  },
  {
    number: "03",
    title: "Evidence over adjectives",
    description:
      "No proficiency bars, no invented uptime, no decorative metrics. The case study is the claim, and the limitation is part of it.",
  },
];

export default async function AboutPage() {
  const [profile, skillGroups, projects] = await Promise.all([
    getSiteProfile(),
    getSkillGroups(),
    getProjects(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="About"
        title="Engineer first. Systems thinker."
        intro={profile.intro}
        aside={
          <div className="rounded-2xl border border-mist bg-white/70 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
              Currently exploring
            </p>
            <ul className="mt-2 space-y-1.5 text-sm leading-6 text-slate">
              {profile.currentlyExploring.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-coral" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[0.7rem] leading-5 text-slate">
              Learning path, not a production claim.
            </p>
          </div>
        }
      />

      <section className="container-page section">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5" data-reveal>
            <MonogramPortrait profile={profile} />
          </div>
          <div className="lg:col-span-7 lg:pl-8" data-reveal style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
            <p className="eyebrow">
              <span className="signal-dot" aria-hidden="true" />
              The short version
            </p>
            <h2 className="section-title mt-4 text-section text-ink">
              The quiet layer behind the product.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-8 text-slate">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/resume"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                <Download className="size-4" aria-hidden="true" />
                CV & downloads
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-mist bg-white/70 px-5 text-sm font-semibold text-ink transition-colors hover:border-brand/30"
              >
                Contact
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-mist bg-white/45">
        <div className="container-page section">
          <SectionHeading
            eyebrow="The path"
            title="A learning curve, not a highlight reel."
            intro="Foundations, practice, and work in progress. No dates or employers are invented; those are added only after owner approval."
          />
          <div className="mt-10 max-w-3xl">
            <JourneyTimeline
              milestones={
                profile.journey?.length ? profile.journey : journey
              }
            />
          </div>
        </div>
      </section>

      <section className="container-page section">
        <SectionHeading
          eyebrow="Operating principles"
          title="What I optimize for."
          intro="Three constraints that show up in the case studies, the trade-offs, and the parts I deliberately leave out."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {principles.map((principle, index) => (
            <article
              key={principle.number}
              className="rounded-[26px] border border-mist bg-white/65 p-6"
              data-reveal
              style={
                {
                  "--reveal-delay": `${index * 70}ms`,
                } as React.CSSProperties
              }
            >
              <p className="font-mono text-[0.68rem] text-brand">
                {principle.number}
              </p>
              <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-ink">
                {principle.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="expertise"
        className="scroll-mt-28 border-y border-mist bg-iris-soft/35"
      >
        <div className="container-page section">
          <SectionHeading
            eyebrow="Expertise"
            title="Tools I use, and where they were applied."
            intro="No proficiency bars. Each tool links back to a case study where it was used, or is labeled as a learning path. The work is the evidence."
          />
          <div className="mt-10">
            <SkillGroups groups={skillGroups} projects={projects} />
          </div>
        </div>
      </section>

      <section className="container-page section">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow">
              <span className="signal-dot" aria-hidden="true" />
              Next
            </p>
            <h2 className="section-title mt-4 text-section text-ink">
              The next system is a conversation.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate">
              If you need a migration that can be reversed, a release path that
              can be explained, or an edge that can survive contact with real
              traffic, start with the constraint.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Start a conversation
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/work"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-mist bg-white/70 px-5 text-sm font-semibold text-ink transition-colors hover:border-brand/30"
            >
              View the work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
