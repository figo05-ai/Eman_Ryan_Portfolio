import Link from "next/link";
import {
  Boxes,
  Cloud,
  Compass,
  Database,
  GitBranch,
  Globe,
  ShieldCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SkillGroup } from "@/lib/content/schema";

const icons = {
  "cloud-infrastructure": Cloud,
  "ci-cd-automation": GitBranch,
  "security-reliability": ShieldCheck,
  "containers-runtime": Boxes,
  "data-observability": Database,
  "web-delivery": Globe,
  "learning-path": Compass,
} as const;

export function SkillsSnapshot({ groups }: { groups: SkillGroup[] }) {
  if (!groups.length) return null;

  return (
    <section id="skills" className="container-page section scroll-mt-24">
      <SectionHeading
        eyebrow="04 — Skills"
        title="The stack behind the work."
        intro="Grouped by what it does, not by a percentage bar. The case studies are the evidence."
        action={
          <Link
            href="/about#expertise"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-mist bg-white/70 px-4 text-sm font-semibold text-ink transition-colors hover:border-brand/30 hover:bg-white"
          >
            Explore expertise
          </Link>
        }
      />

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {groups.slice(0, 3).map((group, index) => {
          const Icon = icons[group.id as keyof typeof icons] ?? Compass;
          return (
            <article
              key={group.id}
              className="flex flex-col rounded-[26px] border border-mist bg-white/65 p-6"
              data-reveal
              style={
                {
                  "--reveal-delay": `${index * 70}ms`,
                } as React.CSSProperties
              }
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-iris-soft text-brand">
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-ink">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate">
                {group.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {group.items.slice(0, 5).map((item) => (
                  <span
                    key={item.name}
                    className="rounded-full border border-mist bg-ivory/70 px-2.5 py-1 text-[0.7rem] font-medium text-slate"
                  >
                    {item.name}
                  </span>
                ))}
              </div>
              <Link
                href="/about#expertise"
                className="mt-auto pt-6 text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
              >
                See where it was applied →
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
