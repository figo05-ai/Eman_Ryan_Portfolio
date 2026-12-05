import Link from "next/link";
import {
  ArrowUpRight,
  Boxes,
  Cloud,
  Compass,
  Database,
  GitBranch,
  Globe,
  ShieldCheck,
} from "lucide-react";
import type { Project, SkillGroup } from "@/lib/content/schema";

const icons = {
  "cloud-infrastructure": Cloud,
  "ci-cd-automation": GitBranch,
  "security-reliability": ShieldCheck,
  "containers-runtime": Boxes,
  "data-observability": Database,
  "web-delivery": Globe,
  "learning-path": Compass,
} as const;

export function SkillGroups({
  groups,
  projects,
}: {
  groups: SkillGroup[];
  projects: Project[];
}) {
  const projectNames = new Map(
    projects.map((project) => [project.slug, project.title]),
  );

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {groups.map((group) => {
        const Icon = icons[group.id as keyof typeof icons] ?? Compass;
        return (
          <article
            key={group.id}
            className="rounded-[20px] border border-mist bg-white/65 p-5 md:p-6"
          >
            <div className="flex items-start gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-iris-soft text-brand">
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-lg font-semibold tracking-[-0.02em] text-ink">
                  {group.title}
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-slate">
                  {group.description}
                </p>
              </div>
            </div>

            <ul className="mt-5 divide-y divide-mist border-t border-mist">
              {group.items.map((item) => (
                <li key={item.name} className="py-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-medium text-ink">{item.name}</p>
                    {item.note ? (
                      <p className="text-[0.7rem] text-slate">{item.note}</p>
                    ) : null}
                  </div>
                  {item.appliedIn.length ? (
                    <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-2">
                      {item.appliedIn.map((slug) => {
                        const title = projectNames.get(slug);
                        if (!title) return null;
                        return (
                          <Link
                            key={slug}
                            href={`/work/${slug}`}
                            className="inline-flex min-h-6 items-center gap-1 text-[0.7rem] font-medium text-brand transition-colors hover:text-brand-hover"
                          >
                            Applied in {title}
                            <ArrowUpRight className="size-3" aria-hidden="true" />
                          </Link>
                        );
                      })}
                    </div>
                  ) : group.id === "learning-path" ? (
                    <p className="mt-1 text-[0.7rem] text-slate">
                      Learning path — not a production claim.
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </div>
  );
}
