import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MonogramPortrait } from "@/components/about/MonogramPortrait";
import type { SiteProfile } from "@/lib/content/schema";

export function AboutPreview({ profile }: { profile: SiteProfile }) {
  return (
    <section
      id="about"
      className="container-page section scroll-mt-24"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5" data-reveal>
          <MonogramPortrait profile={profile} />
        </div>

        <div className="lg:col-span-7 lg:pl-8" data-reveal style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
          <p className="eyebrow">
            <span className="signal-dot" aria-hidden="true" />
            06 — About
          </p>
          <h2 className="section-title mt-4 text-section text-ink">
            Engineer first.
            <br />
            Systems thinker.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate">
            {profile.about[0]}
          </p>
          <p className="mt-4 max-w-xl text-base leading-8 text-slate">
            {profile.about[1]}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {profile.currentlyExploring.map((item) => (
              <span
                key={item}
                className="rounded-full border border-mist bg-white/60 px-3 py-1.5 text-[0.7rem] font-medium text-slate"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/about"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              More about the engineer
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/about#expertise"
              className="text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
            >
              See the full stack →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
