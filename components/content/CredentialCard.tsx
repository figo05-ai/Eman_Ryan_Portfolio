import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award } from "lucide-react";
import { Chip } from "@/components/ui/Chip";
import type { Certification } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

const typeLabels: Record<Certification["credentialType"], string> = {
  certification: "Certification",
  diploma: "Diploma",
  course: "Course completed",
  simulation: "Job simulation",
  training: "Training",
};

const categoryLabels: Record<Certification["category"], string> = {
  cloud: "Cloud",
  devops: "DevOps",
  security: "Security",
  networking: "Networking",
  web: "Web",
  other: "Other",
};

export function CredentialCard({
  certification,
  compact = false,
  className,
}: {
  certification: Certification;
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/certifications/${certification.id}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-[20px] border border-mist bg-white/70 transition-colors hover:border-brand/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ivory",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-mist bg-iris-soft/60">
        {certification.imageUrl ? (
          <Image
            src={certification.imageUrl}
            alt={
              certification.imageAlt ||
              `${certification.title} certificate`
            }
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.015]"
          />
        ) : (
          <>
            <div className="dot-grid absolute inset-0 opacity-50" aria-hidden="true" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
              <span className="flex size-14 items-center justify-center rounded-full border border-white/80 bg-white/70 text-brand shadow-soft">
                <Award className="size-6" aria-hidden="true" />
              </span>
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-slate">
                Certificate image pending upload
              </span>
            </div>
          </>
        )}
        <div className="absolute right-3 top-3">
          <Chip
            tone={certification.status === "verified" ? "iris" : "neutral"}
          >
            {certification.status === "verified"
              ? "Verified"
              : "Verification pending"}
          </Chip>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-slate">
          {typeLabels[certification.credentialType]} ·{" "}
          {categoryLabels[certification.category]}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-[-0.025em] text-ink">
          {certification.title}
        </h3>
        <p className="mt-1 text-sm text-slate">{certification.issuer}</p>

        {!compact ? (
          <p className="mt-3 text-sm leading-6 text-slate">
            {certification.learningOutcome}
          </p>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="text-sm font-semibold text-brand">
            View credential
          </span>
          <span className="inline-flex size-9 items-center justify-center rounded-full border border-mist bg-white/60 text-brand transition-colors group-hover:border-brand/30 group-hover:bg-iris-soft">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
