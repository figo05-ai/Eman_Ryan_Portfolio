import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/content/PageHero";
import { CredentialCard } from "@/components/content/CredentialCard";
import { getCertifications } from "@/lib/content/repository";
import type { CertificationCategory } from "@/lib/content/schema";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Certifications & Credentials",
  description:
    "Certifications and learning records for Eman Ryan. Credentials are published only after the issuer, date, and proof are approved.",
  path: "/certifications",
});

const categories: { value: CertificationCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "devops", label: "DevOps" },
  { value: "security", label: "Security" },
  { value: "cloud", label: "Cloud" },
  { value: "networking", label: "Networking" },
  { value: "web", label: "Web" },
  { value: "other", label: "Other" },
];

const validCategories = new Set<CertificationCategory | "all">(
  categories.map((category) => category.value),
);

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function CertificationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const requested = firstParam(params.category);
  const activeCategory =
    requested && validCategories.has(requested as CertificationCategory)
      ? (requested as CertificationCategory)
      : "all";

  const certifications = await getCertifications();
  const filtered =
    activeCategory === "all"
      ? certifications
      : certifications.filter(
          (certification) => certification.category === activeCategory,
        );

  const counts = certifications.reduce<Record<string, number>>(
    (accumulator, certification) => {
      accumulator.all = (accumulator.all ?? 0) + 1;
      accumulator[certification.category] =
        (accumulator[certification.category] ?? 0) + 1;
      return accumulator;
    },
    { all: 0 },
  );

  return (
    <>
      <PageHero
        eyebrow="Certifications & learning"
        title="Credentials, with the proof attached."
        intro="A certificate is a record, not a personality. Entries appear here only when the issuer, date, and proof are approved. Course completions are labeled as courses."
        aside={
          <div className="rounded-2xl border border-mist bg-white/70 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
              Verification policy
            </p>
            <p className="mt-2 text-sm leading-6 text-slate">
              No stock certificate art. No unverified credential claims. If the
              proof is not available, the record stays pending.
            </p>
          </div>
        }
      />

      <div className="container-page py-10 md:py-14">
        <h2 className="sr-only">Credential records</h2>
        <nav
          aria-label="Filter credentials"
          className="scrollbar-none -mx-1 flex gap-1 overflow-x-auto border-b border-mist px-1 pb-4"
        >
          {categories.map((category) => {
            const active = activeCategory === category.value;
            const count = counts[category.value] ?? 0;
            return (
              <Link
                key={category.value}
                href={
                  category.value === "all"
                    ? "/certifications"
                    : `/certifications?category=${category.value}`
                }
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-3.5 text-sm font-medium transition-colors",
                  active
                    ? "border-brand bg-brand text-white"
                    : "border-transparent text-slate hover:border-mist hover:bg-white hover:text-ink",
                )}
              >
                {category.label}
                <span
                  className={cn(
                    "text-[0.65rem] tabular-nums",
                    active ? "text-white/85" : "text-slate",
                  )}
                >
                  {count}
                </span>
              </Link>
            );
          })}
        </nav>

        {filtered.length ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((certification) => (
              <CredentialCard
                key={certification.id}
                certification={certification}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-[30px] border border-dashed border-mist bg-white/50 px-6 py-16 text-center">
            <h2 className="text-xl font-semibold tracking-[-0.03em] text-ink">
              No credentials in this category yet.
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate">
              Records appear only after the owner supplies the issuer, date, and
              proof. Try another category or return to all credentials.
            </p>
            <Link
              href="/certifications"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              View all credentials
            </Link>
          </div>
        )}

        <div className="mt-10 rounded-[20px] border border-mist bg-ivory/70 p-5 text-sm leading-6 text-slate">
          <p className="font-semibold text-ink">What “verified” means here</p>
          <p className="mt-1.5 max-w-3xl">
            The issuer and date are confirmed, and a public verification link or
            an approved PDF is attached. A course completion is not upgraded to a
            certification. A pending record stays pending until that evidence
            exists.
          </p>
        </div>
      </div>
    </>
  );
}
