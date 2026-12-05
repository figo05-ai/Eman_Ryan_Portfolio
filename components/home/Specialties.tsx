import { Cloud, GitBranch, ShieldCheck } from "lucide-react";

const specialties = [
  {
    title: "Cloud infrastructure",
    description:
      "AWS delivery, Linux hosts, and the details that keep services reachable.",
    icon: Cloud,
  },
  {
    title: "CI/CD & automation",
    description:
      "Release paths that promote a known artifact and remain reversible.",
    icon: GitBranch,
  },
  {
    title: "Security & reliability",
    description:
      "Nginx boundaries, rate limits, backups, and restore checks.",
    icon: ShieldCheck,
  },
];

export function Specialties() {
  return (
    <section
      id="specialties"
      aria-label="Specialties"
      className="container-page scroll-mt-24"
    >
      <div className="grid divide-y divide-mist border-y border-mist md:grid-cols-3 md:divide-x md:divide-y-0">
        {specialties.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex gap-4 px-1 py-6 md:px-7 md:py-8"
              data-reveal
              style={
                {
                  "--reveal-delay": `${index * 70}ms`,
                } as React.CSSProperties
              }
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-mist bg-white/70 text-brand">
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-semibold tracking-[-0.01em] text-ink">
                  {item.title}
                </h2>
                <p className="mt-1.5 max-w-xs text-sm leading-6 text-slate">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
