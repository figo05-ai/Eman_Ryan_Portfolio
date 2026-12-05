import type { JourneyMilestone } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

const statusLabels: Record<JourneyMilestone["status"], string> = {
  foundation: "Foundation",
  practice: "Practice",
  current: "In progress",
  next: "Next",
};

const dotClasses: Record<JourneyMilestone["status"], string> = {
  foundation: "border-slate/40 bg-ivory",
  practice: "border-brand bg-ivory",
  current: "border-coral bg-coral",
  next: "border-mist bg-ivory",
};

export function JourneyTimeline({
  milestones,
}: {
  milestones: JourneyMilestone[];
}) {
  return (
    <ol className="relative ml-2 border-l border-mist pl-6">
      {milestones.map((milestone, index) => (
        <li
          key={milestone.id}
          className="relative pb-9 last:pb-0"
          data-reveal
          style={
            {
              "--reveal-delay": `${index * 60}ms`,
            } as React.CSSProperties
          }
        >
          <span
            className={cn(
              "absolute -left-[1.9rem] top-1.5 size-2.5 rounded-full border-2",
              dotClasses[milestone.status],
            )}
            aria-hidden="true"
          />
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-brand">
              {milestone.label}
            </p>
            <span className="rounded-full border border-mist bg-white/60 px-2 py-0.5 text-[0.63rem] font-medium text-slate">
              {statusLabels[milestone.status]}
            </span>
          </div>
          <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-ink">
            {milestone.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate">
            {milestone.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
