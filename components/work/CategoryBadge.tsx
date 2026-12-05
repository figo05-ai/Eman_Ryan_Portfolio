import { Chip } from "@/components/ui/Chip";
import type {
  ProjectCategory,
  VerificationStatus,
} from "@/lib/content/schema";
import { cn } from "@/lib/utils";

export const categoryLabels: Record<ProjectCategory, string> = {
  production: "Production",
  "live-demo": "Live demo",
  lab: "Lab",
};

const categoryTones = {
  production: "iris",
  "live-demo": "powder",
  lab: "neutral",
} as const;

export function CategoryBadge({
  category,
  className,
}: {
  category: ProjectCategory;
  className?: string;
}) {
  return (
    <Chip tone={categoryTones[category]} className={className}>
      <span className="size-1.5 rounded-full bg-current opacity-70" aria-hidden="true" />
      {categoryLabels[category]}
    </Chip>
  );
}

export function VerificationNote({
  status,
  className,
}: {
  status: VerificationStatus;
  className?: string;
}) {
  if (status === "approved") return null;

  return (
    <p className={cn("text-sm leading-6 text-slate", className)}>
      <span className="font-semibold text-ink">
        {status === "pending" ? "Verification pending." : "In progress."}
      </span>{" "}
      This case study is part of a preview build; no live uptime, client claim,
      or unrecorded metric is implied.
    </p>
  );
}
