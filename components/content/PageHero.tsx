import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  intro,
  aside,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("border-b border-mist", className)}>
      <div className="container-page grid gap-8 py-12 md:grid-cols-12 md:items-end md:py-16">
        <div className="md:col-span-8">
          <p className="eyebrow" data-enter>
            <span className="signal-dot" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1
            className="section-title mt-4 max-w-4xl text-section text-ink"
            data-enter
            style={{ animationDelay: "70ms" }}
          >
            {title}
          </h1>
        </div>
        <div className="md:col-span-4">
          <div
            className="max-w-md text-base leading-7 text-slate"
            data-enter
            style={{ animationDelay: "140ms" }}
          >
            {intro}
          </div>
          {aside ? (
            <div
              className="mt-5"
              data-enter
              style={{ animationDelay: "210ms" }}
            >
              {aside}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
