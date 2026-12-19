import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  FileText,
  FolderKanban,
  UserRound,
} from "lucide-react";
import { ContactIcon } from "@/components/ui/ContactIcon";
import { externalLinkRel, type ContactChannel } from "@/lib/contact";
import { cn } from "@/lib/utils";

const internalLinks = [
  {
    href: "/resume",
    label: "CV & downloads",
    hint: "Approved documents",
    icon: FileText,
  },
  {
    href: "/certifications",
    label: "Certifications",
    hint: "Verified and in review",
    icon: Award,
  },
  {
    href: "/work",
    label: "Selected work",
    hint: "Case studies",
    icon: FolderKanban,
  },
  {
    href: "/about",
    label: "About",
    hint: "The engineer behind it",
    icon: UserRound,
  },
];

export function GetToKnow({ socialLinks }: { socialLinks: ContactChannel[] }) {
  return (
    <section
      id="get-to-know"
      aria-label="Get to know my work"
      className="container-page -mt-2 scroll-mt-24 pb-2 md:-mt-4"
    >
      <div className="rounded-[30px] border border-mist bg-white/70 p-3 shadow-[0_20px_60px_-46px_rgba(32,39,71,0.4)] backdrop-blur-sm md:p-4">
        <div className="grid gap-3 md:grid-cols-12 md:items-center">
          <div className="px-3 py-2 md:col-span-3 md:px-4">
            <p className="eyebrow">
              <span className="signal-dot" aria-hidden="true" />
              Get to know my work
            </p>
            <p className="mt-2 text-sm leading-6 text-slate">
              Start with the short version, then open a case study.
            </p>
          </div>

          <div
            className={cn(
              "grid gap-2 sm:grid-cols-2 md:col-span-9",
              socialLinks.length ? "lg:grid-cols-3" : "lg:grid-cols-4",
            )}
          >
            {internalLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex min-h-14 items-center gap-3 rounded-2xl border border-transparent bg-ivory/70 px-3.5 py-2.5 transition-colors hover:border-mist hover:bg-white"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-iris-soft text-brand">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink">
                      {item.label}
                    </span>
                    <span className="block truncate text-[0.7rem] text-slate">
                      {item.hint}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="ml-auto size-4 shrink-0 text-slate transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}

            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel={externalLinkRel(link.id)}
                className="group flex min-h-14 items-center gap-3 rounded-2xl border border-transparent bg-ivory/70 px-3.5 py-2.5 transition-colors hover:border-mist hover:bg-white"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-iris-soft text-brand">
                  <ContactIcon id={link.id} className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink">
                    {link.label}
                  </span>
                  <span className="block truncate text-[0.7rem] text-slate">
                    Public profile
                  </span>
                </span>
                <ArrowUpRight
                  className="ml-auto size-4 shrink-0 text-slate transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
