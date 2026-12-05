import { Award, ExternalLink, FileText, Lock } from "lucide-react";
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
    <article
      className={cn(
        "flex flex-col rounded-[24px] border border-mist bg-white/70 p-5",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-10 items-center justify-center rounded-full bg-iris-soft text-brand">
          <Award className="size-[18px]" aria-hidden="true" />
        </span>
        <Chip tone={certification.status === "verified" ? "iris" : "neutral"}>
          {certification.status === "verified"
            ? "Verified"
            : "Verification pending"}
        </Chip>
      </div>

      <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-slate">
        {typeLabels[certification.credentialType]} ·{" "}
        {categoryLabels[certification.category]}
      </p>
      <h3 className="mt-2 text-lg font-semibold leading-snug tracking-[-0.025em] text-ink">
        {certification.title}
      </h3>
      <p className="mt-1 text-sm text-slate">{certification.issuer}</p>

      {!compact ? (
        <p className="mt-4 text-sm leading-6 text-slate">
          {certification.learningOutcome}
        </p>
      ) : null}

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
        {certification.fileUrl ? (
          <a
            href={certification.fileUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-mist bg-white/70 px-3.5 text-xs font-semibold text-ink transition-colors hover:border-brand/30"
          >
            <FileText className="size-3.5" aria-hidden="true" />
            View PDF
          </a>
        ) : null}
        {certification.verifyUrl ? (
          <a
            href={certification.verifyUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-mist bg-white/70 px-3.5 text-xs font-semibold text-ink transition-colors hover:border-brand/30"
          >
            <ExternalLink className="size-3.5" aria-hidden="true" />
            Verify
          </a>
        ) : null}
        {!certification.fileUrl && !certification.verifyUrl ? (
          <p className="inline-flex items-center gap-1.5 text-xs leading-5 text-slate">
            <Lock className="size-3.5" aria-hidden="true" />
            Proof and verification link pending owner approval.
          </p>
        ) : null}
      </div>
    </article>
  );
}
