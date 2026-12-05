import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function CaseSection({
  id,
  number,
  title,
  aside,
  children,
  className,
  wide = false,
}: {
  id: string;
  number: string;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-36 border-t border-mist py-12 md:py-16",
        className,
      )}
    >
      {wide ? (
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="font-mono text-[0.68rem] text-brand">{number}</p>
            <h2 className="section-title mt-3 text-subsection text-ink">
              {title}
            </h2>
            {aside ? (
              <div className="mt-4 max-w-xl text-sm leading-6 text-slate">
                {aside}
              </div>
            ) : null}
          </div>
          <div className="mt-8 min-w-0">{children}</div>
        </div>
      ) : (
        <div className="container-page grid gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-4">
            <p className="font-mono text-[0.68rem] text-brand">{number}</p>
            <h2 className="section-title mt-3 text-subsection text-ink">
              {title}
            </h2>
            {aside ? (
              <div className="mt-4 max-w-sm text-sm leading-6 text-slate">
                {aside}
              </div>
            ) : null}
          </div>
          <div className="min-w-0 lg:col-span-8">{children}</div>
        </div>
      )}
    </section>
  );
}
