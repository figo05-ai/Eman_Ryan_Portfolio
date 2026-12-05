import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  ExternalLink,
  FileText,
  Lock,
} from "lucide-react";
import { Chip } from "@/components/ui/Chip";
import {
  getCertificationById,
  getCertifications,
} from "@/lib/content/repository";
import type { Certification } from "@/lib/content/schema";

export const revalidate = 300;
export const dynamicParams = true;

const categoryLabels: Record<Certification["category"], string> = {
  cloud: "Cloud",
  devops: "DevOps",
  security: "Security",
  networking: "Networking",
  web: "Web",
  other: "Other",
};

const typeLabels: Record<Certification["credentialType"], string> = {
  certification: "Certification",
  diploma: "Diploma",
  course: "Course completed",
  simulation: "Job simulation",
  training: "Training",
};

export async function generateStaticParams() {
  const certifications = await getCertifications();
  return certifications.map((certification) => ({ id: certification.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const certification = await getCertificationById(id);

  if (!certification) return { title: "Credential not found" };

  return {
    title: certification.title,
    description: certification.learningOutcome,
    alternates: { canonical: `/certifications/${certification.id}` },
    openGraph: {
      title: certification.title,
      description: `${certification.issuer} — ${certification.title}`,
      url: `/certifications/${certification.id}`,
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
  };
}

export default async function CertificationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const certification = await getCertificationById(id);
  if (!certification) notFound();

  return (
    <>
      <section className="relative overflow-hidden border-b border-mist">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(237,233,255,0.8),transparent_40%),radial-gradient(circle_at_8%_90%,rgba(234,240,255,0.65),transparent_36%)]"
          aria-hidden="true"
        />
        <div className="container-page relative py-10 md:py-16">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-slate"
          >
            <Link
              href="/certifications"
              className="transition-colors hover:text-ink"
            >
              Certifications
            </Link>
            <span aria-hidden="true">/</span>
            <span>{categoryLabels[certification.category]}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap gap-2">
                <Chip tone="iris">
                  {categoryLabels[certification.category]}
                </Chip>
                <Chip>
                  {typeLabels[certification.credentialType]}
                </Chip>
                <Chip
                  tone={
                    certification.status === "verified" ? "iris" : "neutral"
                  }
                >
                  {certification.status === "verified"
                    ? "Verified"
                    : "Verification pending"}
                </Chip>
              </div>

              <h1 className="section-title mt-5 max-w-3xl text-4xl text-ink md:text-6xl">
                {certification.title}
              </h1>
              <p className="mt-3 text-lg font-medium text-slate">
                {certification.issuer}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate">
                {certification.learningOutcome}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {certification.fileUrl ? (
                  <a
                    href={certification.fileUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                  >
                    <FileText className="size-4" aria-hidden="true" />
                    View certificate PDF
                  </a>
                ) : null}
                {certification.verifyUrl ? (
                  <a
                    href={certification.verifyUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-mist bg-white/70 px-5 text-sm font-semibold text-ink transition-colors hover:border-brand/30"
                  >
                    <ExternalLink className="size-4" aria-hidden="true" />
                    Verify with issuer
                  </a>
                ) : null}
                <Link
                  href="/certifications"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-mist bg-white/70 px-5 text-sm font-semibold text-ink transition-colors hover:border-brand/30"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  All credentials
                </Link>
              </div>

              {!certification.fileUrl && !certification.verifyUrl ? (
                <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-mist bg-ivory/80 px-3.5 py-2 text-xs text-slate">
                  <Lock className="size-3.5" aria-hidden="true" />
                  Proof and verification link pending owner approval.
                </p>
              ) : null}
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[30px] border border-mist bg-iris-soft/60 shadow-soft">
                {certification.imageUrl ? (
                  <Image
                    src={certification.imageUrl}
                    alt={
                      certification.imageAlt ||
                      `${certification.title} certificate`
                    }
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                ) : (
                  <>
                    <div
                      className="dot-grid absolute inset-0 opacity-50"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
                      <span className="flex size-20 items-center justify-center rounded-full border border-white/80 bg-white/70 text-brand shadow-soft">
                        <Award className="size-9" aria-hidden="true" />
                      </span>
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-slate">
                        Certificate image pending upload
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {certification.details ? (
        <section className="container-page py-10 md:py-12">
          <div className="max-w-3xl">
            <p className="eyebrow">
              <span className="signal-dot" aria-hidden="true" />
              Overview
            </p>
            <h2 className="section-title mt-3 text-2xl text-ink md:text-3xl">
              What this credential covered.
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-7 text-slate">
              {certification.details
                .split(/\n\s*\n/)
                .map((paragraph) => paragraph.trim())
                .filter(Boolean)
                .map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="container-page py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">
              <span className="signal-dot" aria-hidden="true" />
              Credential record
            </p>
            <h2 className="section-title mt-3 text-2xl text-ink">
              What this record represents.
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate">
              A credential is a record, not a personality. The issuer, date,
              and proof are published only after owner approval.
            </p>
          </div>
          <div className="lg:col-span-8">
            <dl className="divide-y divide-mist border-y border-mist">
              <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-slate">
                  Issuer
                </dt>
                <dd className="text-sm leading-6 text-ink">
                  {certification.issuer}
                </dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-slate">
                  Issued
                </dt>
                <dd className="text-sm leading-6 text-ink">
                  {certification.issuedAt ?? "Date pending verification"}
                </dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-slate">
                  Category
                </dt>
                <dd className="text-sm leading-6 text-ink">
                  {categoryLabels[certification.category]}
                </dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-slate">
                  Type
                </dt>
                <dd className="text-sm leading-6 text-ink">
                  {typeLabels[certification.credentialType]}
                </dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-slate">
                  Status
                </dt>
                <dd className="text-sm leading-6 text-ink">
                  {certification.status === "verified"
                    ? "Verified"
                    : "Verification pending owner approval"}
                </dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-slate">
                  Learning outcome
                </dt>
                <dd className="text-sm leading-6 text-slate">
                  {certification.learningOutcome}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
