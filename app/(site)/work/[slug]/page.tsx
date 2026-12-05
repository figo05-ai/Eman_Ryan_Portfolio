import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Info,
  ShieldCheck,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { MermaidDiagram } from "@/components/architecture/MermaidDiagram";
import { ProjectVisual } from "@/components/brand/ProjectVisual";
import { CaseSection } from "@/components/content/CaseSection";
import { CodeBlock } from "@/components/content/CodeBlock";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  CategoryBadge,
  VerificationNote,
  categoryLabels,
} from "@/components/work/CategoryBadge";
import { ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import {
  getProjectBySlug,
  getProjectSlugs,
  getProjects,
  getSiteProfile,
  getStories,
} from "@/lib/content/repository";
import { architectureNotes, architectureToMermaid } from "@/lib/mermaid";
import { projectJsonLd } from "@/lib/seo";

export const revalidate = 300;
export const dynamicParams = true;

const collaborationLabels = {
  client: "Client delivery",
  team: "Collaborative project",
  personal: "Personal project",
  training: "Training lab",
} as const;

const opsLabels: Record<string, string> = {
  security: "Security",
  backups: "Backups",
  releases: "Releases",
  monitoring: "Monitoring",
  limitations: "Limitations",
};

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  const title = project.seo?.title ?? project.title;
  const description = project.seo?.description ?? project.shortSummary;

  return {
    title,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/work/${project.slug}`,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, profile, allProjects, stories] = await Promise.all([
    getProjectBySlug(slug),
    getSiteProfile(),
    getProjects(),
    getStories(),
  ]);

  if (!project) notFound();

  const index = allProjects.findIndex((item) => item.slug === project.slug);
  const previous =
    allProjects[(index - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(index + 1) % allProjects.length];
  const relatedStory = stories.find(
    (story) => story.projectSlug === project.slug,
  );

  const opsEntries = project.ops
    ? Object.entries(project.ops).filter(
        (entry): entry is [string, string] => Boolean(entry[1]),
      )
    : [];

  const showSection = (key: keyof NonNullable<typeof project.sections>) =>
    project.sections?.[key] !== false;
  const mermaidCode =
    project.architectureMermaid ??
    (project.architecture ? architectureToMermaid(project.architecture) : null);
  const architectureVisible = Boolean(mermaidCode) && showSection("architecture");
  const customSections = project.customSections ?? [];

  const sections = [
    ...(showSection("context")
      ? [{ id: "context", label: "Context" }]
      : []),
    ...(architectureVisible
      ? [{ id: "architecture", label: "Architecture" }]
      : []),
    ...(showSection("challenge")
      ? [{ id: "challenge", label: "Challenge" }]
      : []),
    ...(showSection("outcomes") &&
    (project.outcomes.length || opsEntries.length)
      ? [{ id: "outcomes", label: "Outcomes" }]
      : []),
    ...(showSection("proof") && project.codeSamples.length
      ? [{ id: "proof", label: "Proof" }]
      : []),
    ...(showSection("gallery") && project.gallery?.length
      ? [{ id: "gallery", label: "Gallery" }]
      : []),
    ...(showSection("takeaways") && project.takeaways.length
      ? [{ id: "takeaways", label: "Takeaways" }]
      : []),
    ...customSections.map((section, index) => ({
      id: `custom-${index}`,
      label: section.title,
    })),
  ];

  const sectionNumber = (id: string) =>
    String(sections.findIndex((section) => section.id === id) + 1).padStart(
      2,
      "0",
    );

  return (
    <>
      <JsonLd data={projectJsonLd(project, profile)} />

      <section className="relative overflow-hidden border-b border-mist">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(237,233,255,0.75),transparent_40%),radial-gradient(circle_at_6%_90%,rgba(234,240,255,0.65),transparent_36%)]"
          aria-hidden="true"
        />
        <div className="container-page relative py-10 md:py-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate">
            <Link href="/work" className="transition-colors hover:text-ink">
              Work
            </Link>
            <span aria-hidden="true">/</span>
            <span>{categoryLabels[project.category]}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap gap-2">
                <CategoryBadge category={project.category} />
                <Chip>{collaborationLabels[project.collaborationType]}</Chip>
                {project.dates ? <Chip>{project.dates}</Chip> : null}
              </div>

              <h1 className="section-title mt-5 max-w-3xl text-4xl text-ink md:text-6xl">
                {project.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate md:text-lg">
                {project.shortSummary}
              </p>

              <dl className="mt-8 grid gap-5 border-t border-mist pt-6 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-slate">
                    Role
                  </dt>
                  <dd className="mt-1.5 text-sm leading-6 text-ink">
                    {project.role}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-slate">
                    Category
                  </dt>
                  <dd className="mt-1.5 text-sm leading-6 text-ink">
                    {categoryLabels[project.category]}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-slate">
                    Collaboration
                  </dt>
                  <dd className="mt-1.5 text-sm leading-6 text-ink">
                    {collaborationLabels[project.collaborationType]}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-slate">
                    Status
                  </dt>
                  <dd className="mt-1.5 text-sm leading-6 text-ink">
                    {project.verification === "approved"
                      ? "Owner approved"
                      : project.category === "lab"
                        ? "Training lab"
                        : "Owner verification pending"}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-mist bg-white/60 px-2.5 py-1 text-[0.7rem] font-medium text-slate"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <ButtonLink href={project.liveUrl} external>
                    Live site
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </ButtonLink>
                ) : null}
                {project.repoUrl ? (
                  <ButtonLink href={project.repoUrl} variant="secondary" external>
                    <GithubIcon className="size-4" />
                    Repository
                  </ButtonLink>
                ) : null}
                <ButtonLink href="/contact" variant="secondary">
                  Discuss this work
                  <ArrowRight className="size-4" aria-hidden="true" />
                </ButtonLink>
              </div>

              {project.demoNotice ? (
                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-coral/25 bg-coral/10 px-4 py-3 text-sm leading-6 text-ink">
                  <Info className="mt-0.5 size-4 shrink-0 text-coral" aria-hidden="true" />
                  <p>{project.demoNotice}</p>
                </div>
              ) : null}

              {project.statusNote ? (
                <div className="mt-4 flex items-start gap-3 rounded-2xl border border-mist bg-white/60 px-4 py-3">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                  <p className="text-sm leading-6 text-slate">{project.statusNote}</p>
                </div>
              ) : (
                <VerificationNote status={project.verification} className="mt-4" />
              )}
            </div>

            <div className="lg:col-span-5" data-enter style={{ animationDelay: "120ms" }}>
              {project.imageUrl ? (
                <div className="relative aspect-[5/4] overflow-hidden rounded-[30px] border border-mist bg-surface shadow-soft">
                  <Image
                    src={project.imageUrl}
                    alt={project.imageAlt || project.title}
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <ProjectVisual
                  variant={project.visual}
                  className="aspect-[5/4] shadow-soft"
                />
              )}
              <p className="mt-3 text-xs leading-5 text-slate">
                {project.imageUrl
                  ? "Project image supplied for this case study."
                  : "A system sketch, not a screenshot. The diagram and case study carry the evidence."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <nav
        aria-label="Case study sections"
        className="sticky top-[72px] z-30 border-b border-mist bg-ivory/92 backdrop-blur-xl"
      >
        <div className="scrollbar-none container-page flex gap-5 overflow-x-auto py-3 text-xs font-medium text-slate">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="whitespace-nowrap transition-colors hover:text-ink"
            >
              {section.label}
            </a>
          ))}
        </div>
      </nav>

      {showSection("context") ? (
      <CaseSection
        id="context"
        number={sectionNumber("context")}
        title="Context & responsibility"
        aside="What the system serves, what changed, and where my ownership stopped."
      >
        <div className="case-prose">
          <p>{project.problem}</p>
          <p>
            The work is presented as a case study, not a client reference. Role,
            collaboration type, and publication status are stated explicitly so
            the scope is not inflated.
          </p>
        </div>
      </CaseSection>
      ) : null}

      {architectureVisible && mermaidCode ? (
        <CaseSection
          id="architecture"
          number={sectionNumber("architecture")}
          title="Architecture"
          aside="Rendered from the Mermaid source. The diagram source and architecture notes are available below."
          wide
        >
          <MermaidDiagram
            code={mermaidCode}
            caption={
              project.architectureCaption ?? project.architecture?.caption
            }
            notes={
              project.architecture
                ? architectureNotes(project.architecture)
                : undefined
            }
          />
        </CaseSection>
      ) : null}

      {showSection("challenge") ? (
      <CaseSection
        id="challenge"
        number={sectionNumber("challenge")}
        title="Engineering challenge"
        aside="The decision, the trade-offs, and what was deliberately not done."
      >
        <div className="case-prose">
          <p>{project.approach}</p>
        </div>

        {project.tradeoffs.length ? (
          <div className="mt-8">
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink">
              Trade-offs
            </h3>
            <ul className="mt-4 space-y-3">
              {project.tradeoffs.map((tradeoff) => (
                <li
                  key={tradeoff}
                  className="flex gap-3 rounded-2xl border border-mist bg-white/55 px-4 py-3 text-sm leading-6 text-slate"
                >
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-coral"
                    aria-hidden="true"
                  />
                  {tradeoff}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </CaseSection>
      ) : null}

      {showSection("outcomes") && (project.outcomes.length || opsEntries.length) ? (
        <CaseSection
          id="outcomes"
          number={sectionNumber("outcomes")}
          title="Outcomes & operating notes"
          aside="Only observed or documented outcomes. No uptime figure is claimed without a measurement record."
        >
          {project.outcomes.length ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {project.outcomes.map((outcome) => (
                <article
                  key={outcome.label}
                  className="rounded-2xl border border-mist bg-white/65 p-4"
                >
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-slate">
                    {outcome.label}
                  </p>
                  <p className="mt-2 text-base font-semibold leading-6 text-ink">
                    {outcome.value}
                  </p>
                  {outcome.note ? (
                    <p className="mt-1.5 text-sm leading-6 text-slate">
                      {outcome.note}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          ) : null}

          {opsEntries.length ? (
            <dl className="mt-8 divide-y divide-mist border-y border-mist">
              {opsEntries.map(([key, value]) => (
                <div
                  key={key}
                  className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-5"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-slate">
                    {opsLabels[key] ?? key}
                  </dt>
                  <dd className="text-sm leading-6 text-slate">{value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </CaseSection>
      ) : null}

      {showSection("proof") && project.codeSamples.length ? (
        <CaseSection
          id="proof"
          number={sectionNumber("proof")}
          title="Implementation proof"
          aside="Sanitized excerpts only. Secrets, private hosts, and customer data are removed before publication."
        >
          <div className="space-y-5">
            {project.codeSamples.map((sample) => (
              <CodeBlock key={`${sample.file}-${sample.language}`} sample={sample} />
            ))}
          </div>
        </CaseSection>
      ) : null}

      {showSection("gallery") && project.gallery?.length ? (
        <CaseSection
          id="gallery"
          number={sectionNumber("gallery")}
          title="Gallery"
          aside="Sanitized screenshots and evidence supplied for this case study."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {project.gallery.map((item, index) => (
              <figure
                key={`${item.url}-${index}`}
                className="overflow-hidden rounded-2xl border border-mist bg-white/60"
              >
                <div className="relative aspect-[4/3] bg-ivory">
                  <Image
                    src={item.url}
                    alt={item.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                {item.caption ? (
                  <figcaption className="px-4 py-3 text-xs leading-5 text-slate">
                    {item.caption}
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        </CaseSection>
      ) : null}

      {showSection("takeaways") && project.takeaways.length ? (
        <CaseSection
          id="takeaways"
          number={sectionNumber("takeaways")}
          title="Takeaways"
          aside="The lesson is part of the deliverable."
        >
          <ol className="space-y-5">
            {project.takeaways.map((takeaway, takeawayIndex) => (
              <li key={takeaway} className="flex gap-4">
                <span className="font-mono text-xs text-brand">
                  {String(takeawayIndex + 1).padStart(2, "0")}
                </span>
                <p className="max-w-2xl text-base leading-7 text-slate">
                  {takeaway}
                </p>
              </li>
            ))}
          </ol>
        </CaseSection>
      ) : null}

      {customSections.map((section, index) => (
        <CaseSection
          key={`custom-${index}`}
          id={`custom-${index}`}
          number={sectionNumber(`custom-${index}`)}
          title={section.title}
          aside="A custom section from the project template."
        >
          <div className="case-prose space-y-4">
            {section.body.split(/\n\n+/).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </CaseSection>
      ))}

      {relatedStory ? (
        <section className="container-page pb-4">
          <div className="rounded-[28px] border border-mist bg-iris-soft/50 p-6 md:p-8">
            <p className="eyebrow">
              <span className="signal-dot" aria-hidden="true" />
              Related engineer story
            </p>
            <h2 className="mt-3 text-xl font-semibold tracking-[-0.03em] text-ink">
              {relatedStory.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate">
              {relatedStory.summary}
            </p>
            <Link
              href={`/stories#${relatedStory.slug}`}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
            >
              Read the sanitized story
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      ) : null}

      <nav aria-label="Project navigation" className="border-y border-mist">
        <div className="container-page grid gap-4 py-10 sm:grid-cols-2">
          {previous ? (
            <Link
              href={`/work/${previous.slug}`}
              className="group rounded-2xl border border-mist bg-white/60 p-5 transition-colors hover:border-brand/30"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-slate">
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                Previous project
              </span>
              <span className="mt-2 block text-lg font-semibold tracking-[-0.02em] text-ink">
                {previous.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={`/work/${next.slug}`}
              className="group rounded-2xl border border-mist bg-white/60 p-5 text-right transition-colors hover:border-brand/30"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-slate">
                Next project
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
              <span className="mt-2 block text-lg font-semibold tracking-[-0.02em] text-ink">
                {next.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </nav>

      <section className="container-page py-12 md:py-16">
        <div className="relative overflow-hidden rounded-[30px] bg-brand p-7 text-white md:p-10">
          <div className="dot-grid absolute inset-0 opacity-20" aria-hidden="true" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/85">
                Next step
              </p>
              <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
                Have a similar problem?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/85">
                Bring the constraint, the failure mode, or the release that keeps
                going wrong. We can start there.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="secondary">
                Start a conversation
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href="/work"
                variant="ghost"
                className="text-white hover:bg-white/10 hover:text-white"
              >
                Back to work
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
