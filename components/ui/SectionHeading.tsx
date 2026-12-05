import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  action,
  id,
  className,
  titleClassName,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  id?: string;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className="max-w-2xl">
        <p className="eyebrow">
          <span className="signal-dot" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2
          id={id}
          className={["section-title mt-4 text-section text-ink", titleClassName]
            .filter(Boolean)
            .join(" ")}
        >
          {title}
        </h2>
        {intro ? (
          <div className="mt-5 max-w-2xl text-base leading-7 text-slate md:text-lg md:leading-8">
            {intro}
          </div>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
