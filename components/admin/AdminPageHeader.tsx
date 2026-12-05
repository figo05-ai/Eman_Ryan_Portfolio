import type { ReactNode } from "react";

export function AdminPageHeader({
  eyebrow,
  title,
  intro,
  action,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 border-b border-mist pb-6 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow">
          <span className="signal-dot" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="section-title mt-3 text-3xl text-ink md:text-4xl">
          {title}
        </h1>
        {intro ? (
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate">
            {intro}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
