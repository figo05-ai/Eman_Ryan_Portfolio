"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { Search, X } from "lucide-react";
import { Combobox } from "@/components/ui/Combobox";
import { ProjectCard } from "@/components/work/ProjectCard";
import {
  countProjectsByCategory,
  filterProjects,
  getProjectTags,
  isProjectCategory,
} from "@/lib/content/filters";
import type { Project, ProjectCategory } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

type CategoryFilter = ProjectCategory | "all";

const categories: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "production", label: "Production" },
  { value: "live-demo", label: "Live demos" },
  { value: "lab", label: "Labs" },
];

export function WorkExplorer({
  projects,
  initialCategory = "all",
  initialQuery = "",
  initialTag = null,
  lockedCategory,
  showCategoryFilters = true,
  showSearch = true,
}: {
  projects: Project[];
  initialCategory?: CategoryFilter;
  initialQuery?: string;
  initialTag?: string | null;
  lockedCategory?: ProjectCategory;
  showCategoryFilters?: boolean;
  showSearch?: boolean;
}) {
  const pathname = usePathname();
  const [category, setCategory] = useState<CategoryFilter>(
    lockedCategory ?? initialCategory,
  );
  const [query, setQuery] = useState(initialQuery);
  const [tag, setTag] = useState<string | null>(initialTag);
  const deferredQuery = useDeferredValue(query);

  const tags = useMemo(() => getProjectTags(projects), [projects]);
  const counts = useMemo(() => countProjectsByCategory(projects), [projects]);

  const filtered = useMemo(
    () =>
      filterProjects(projects, {
        category: lockedCategory ?? category,
        query: deferredQuery,
        tag,
      }),
    [projects, lockedCategory, category, deferredQuery, tag],
  );

  const hasActiveFilters =
    (lockedCategory ? false : category !== "all") ||
    query.trim().length > 0 ||
    Boolean(tag);

  useEffect(() => {
    const params = new URLSearchParams();

    if (!lockedCategory && category !== "all") {
      params.set("type", category);
    }
    if (query.trim()) params.set("q", query.trim());
    if (tag) params.set("tag", tag);

    const nextUrl = params.toString()
      ? `${pathname}?${params.toString()}`
      : pathname;

    window.history.replaceState(null, "", nextUrl);
  }, [category, lockedCategory, pathname, query, tag]);

  useEffect(() => {
    function handlePopState() {
      const params = new URLSearchParams(window.location.search);
      const type = params.get("type");
      setCategory(
        type && isProjectCategory(type) ? type : lockedCategory ?? "all",
      );
      setQuery(params.get("q") ?? "");
      setTag(params.get("tag"));
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [lockedCategory]);

  function clearFilters() {
    setCategory(lockedCategory ?? "all");
    setQuery("");
    setTag(null);
  }

  return (
    <div>
      <div className="rounded-[30px] border border-mist bg-white/65 p-3 shadow-[0_18px_50px_-40px_rgba(32,39,71,0.35)] md:p-4">
        {showCategoryFilters ? (
          <div className="scrollbar-none -mx-1 flex gap-1 overflow-x-auto px-1 pb-2">
            {categories.map((item) => {
              const active = category === item.value;
              const count = counts[item.value];
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(item.value)}
                  className={cn(
                    "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-3.5 text-sm font-medium transition-colors",
                    active
                      ? "border-brand bg-brand text-white"
                      : "border-transparent text-slate hover:border-mist hover:bg-ivory hover:text-ink",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "text-[0.65rem] tabular-nums",
                      active ? "text-white/85" : "text-slate",
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        ) : null}

        <div
          className={cn(
            "flex flex-col gap-2 md:flex-row md:items-center",
            showCategoryFilters && "border-t border-mist pt-3",
          )}
        >
          {showSearch ? (
            <div className="relative flex-1">
              <label htmlFor="project-search" className="sr-only">
                Search projects
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by project, stack, or problem"
                className="min-h-11 w-full rounded-full border border-mist bg-white/80 py-2.5 pl-10 pr-10 text-sm text-ink placeholder:text-slate focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/20"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-slate transition-colors hover:bg-ivory hover:text-ink"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          ) : null}

          <div className="relative md:w-56">
            <label htmlFor="project-tag" className="sr-only">
              Filter by technology
            </label>
            <Combobox
              id="project-tag"
              label="Filter by technology"
              value={tag ?? ""}
              onChange={(next) => setTag(next || null)}
              options={[
                { value: "", label: "All technologies" },
                ...tags.map((item) => ({ value: item, label: item })),
              ]}
              buttonClassName="flex min-h-11 w-full items-center justify-between gap-3 rounded-full border border-mist bg-white/80 py-2.5 pl-4 pr-3.5 text-sm text-ink transition-colors hover:border-brand/30 focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/20"
              menuClassName="md:w-64"
            />
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          {hasActiveFilters
            ? filtered.length === 1
              ? " matches the current filters."
              : " match the current filters."
            : " in the archive."}
        </p>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={clearFilters}
            className="text-sm font-semibold text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand-hover"
          >
            Clear filters
          </button>
        ) : null}
      </div>

      {filtered.length ? (
        <div
          id="project-results"
          className="mt-8 grid gap-8 md:grid-cols-2"
        >
          {filtered.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              variant={index === 0 ? "wide" : "default"}
              className={index === 0 ? "md:col-span-2" : undefined}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-[30px] border border-dashed border-mist bg-white/50 px-6 py-16 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-iris-soft text-brand">
            <Search className="size-5" aria-hidden="true" />
          </div>
          <h2 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-ink">
            No projects match those filters.
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate">
            Try a different category or technology, or clear the search to see
            the full archive.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
