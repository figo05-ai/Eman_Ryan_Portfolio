import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectVisual } from "@/components/brand/ProjectVisual";
import { CategoryBadge } from "@/components/work/CategoryBadge";
import type { Project } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  variant = "default",
  revealDelay,
  className,
}: {
  project: Project;
  variant?: "default" | "wide";
  revealDelay?: number;
  className?: string;
}) {
  const visibleStack = project.stack.slice(0, 4);
  const extraStack = project.stack.length - visibleStack.length;
  const revealProps =
    typeof revealDelay === "number"
      ? {
          "data-reveal": "",
          style: { "--reveal-delay": `${revealDelay}ms` } as React.CSSProperties,
        }
      : {};

  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn(
        "group block rounded-[30px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4 focus-visible:ring-offset-ivory",
        variant === "wide"
          ? "grid gap-5 md:grid-cols-12 md:items-stretch"
          : "flex flex-col",
        className,
      )}
      {...revealProps}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[30px] border border-mist bg-surface",
          variant === "wide" ? "md:col-span-7" : "",
          project.imageUrl
            ? variant === "wide"
              ? "min-h-[320px] md:min-h-[460px]"
              : "aspect-[4/3]"
            : "",
        )}
      >
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={project.imageAlt || project.title}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
            className={cn(
              "object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.018]",
              variant === "wide"
                ? "min-h-[300px]"
                : "",
            )}
          />
        ) : (
          <ProjectVisual
            variant={project.visual}
            className={cn(
              "transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.018]",
              variant === "wide"
                ? "aspect-[5/4] h-full min-h-[300px] md:aspect-auto"
                : "aspect-[4/3]",
            )}
          />
        )}
        <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-3">
          <CategoryBadge category={project.category} />
          <span className="hidden rounded-full border border-white/60 bg-white/70 px-2.5 py-1 text-[0.65rem] font-medium text-slate backdrop-blur sm:inline-flex">
            {project.role}
          </span>
        </div>
      </div>

      <div
        className={cn(
          "flex flex-col",
          variant === "wide"
            ? "justify-center px-1 py-2 md:col-span-5 md:px-5"
            : "px-1 pt-5",
        )}
      >
        <h3 className="text-2xl font-semibold leading-[1.12] tracking-[-0.035em] text-ink md:text-[1.7rem]">
          {project.title}
        </h3>
        <p className="mt-3 max-w-xl text-sm leading-6 text-slate md:text-[0.95rem] md:leading-7">
          {project.shortSummary}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {visibleStack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-mist bg-white/60 px-2.5 py-1 text-[0.7rem] font-medium text-slate"
            >
              {item}
            </span>
          ))}
          {extraStack > 0 ? (
            <span className="rounded-full border border-mist bg-white/60 px-2.5 py-1 text-[0.7rem] font-medium text-slate">
              +{extraStack}
            </span>
          ) : null}
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-mist pt-4">
          <span className="text-sm font-semibold text-brand">
            View case study
          </span>
          <span className="inline-flex size-9 items-center justify-center rounded-full border border-mist bg-white/60 text-brand transition-colors group-hover:border-brand/30 group-hover:bg-iris-soft">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
