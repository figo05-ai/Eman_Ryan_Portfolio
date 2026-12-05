import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Database,
  FolderKanban,
  Inbox,
  UserRound,
  Wrench,
} from "lucide-react";
import { getAdminCounts, listAdminMessages } from "@/lib/admin/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Overview",
};

const cards = [
  {
    key: "projects",
    label: "Projects",
    href: "/admin/content/projects",
    icon: FolderKanban,
    description: "Case studies, categories, architecture, publish state.",
  },
  {
    key: "certifications",
    label: "Certifications",
    href: "/admin/content/certifications",
    icon: Award,
    description: "Credential records, proof links, verification state.",
  },
  {
    key: "stories",
    label: "Engineer stories",
    href: "/admin/content/stories",
    icon: BookOpen,
    description: "Sanitized incident notes and lessons.",
  },
  {
    key: "skillGroups",
    label: "Skill groups",
    href: "/admin/content/skillGroups",
    icon: Wrench,
    description: "Grouped tools and applied-in project links.",
  },
  {
    key: "site",
    label: "Site profile",
    href: "/admin/content/site/profile",
    icon: UserRound,
    description: "Name, role, contact channels, CV, and about copy.",
  },
  {
    key: "messages",
    label: "Messages",
    href: "/admin/messages",
    icon: Inbox,
    description: "Contact form submissions and their status.",
  },
] as const;

export default async function AdminOverviewPage() {
  const [counts, messages] = await Promise.all([
    getAdminCounts(),
    listAdminMessages(),
  ]);

  const recent = messages.messages.slice(0, 3);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">
            <span className="signal-dot" aria-hidden="true" />
            Admin overview
          </p>
          <h1 className="section-title mt-3 text-3xl text-ink md:text-4xl">
            Content control room.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate">
            Edit every public record, add or remove documents, manage uploaded
            files, and review contact messages. Changes revalidate the public
            site immediately.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-mist bg-white/70 px-4 text-sm font-semibold text-ink transition-colors hover:border-brand/30"
        >
          View public site
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      {!counts.configured ? (
        <div className="mt-6 rounded-2xl border border-coral/25 bg-coral/10 px-4 py-3 text-sm leading-6 text-ink">
          <p className="font-semibold">Firestore is not configured.</p>
          <p className="mt-1 text-slate">
            Add the Firebase Admin credentials and set{" "}
            <span className="font-mono text-xs">CONTENT_SOURCE=firestore</span>.
            The admin cannot persist content without Firestore.
          </p>
        </div>
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          const count =
            card.key === "messages"
              ? counts.messages
              : counts.counts[card.key] ?? 0;

          return (
            <Link
              key={card.key}
              href={card.href}
              className="group rounded-[24px] border border-mist bg-white/65 p-5 transition-colors hover:border-brand/30 hover:bg-white"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-iris-soft text-brand">
                  <Icon className="size-[18px]" aria-hidden="true" />
                </span>
                <span className="font-mono text-2xl font-semibold tabular-nums text-ink">
                  {count}
                </span>
              </div>
              <h2 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-ink">
                {card.label}
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-slate">
                {card.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                Open
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-12">
        <div className="rounded-[24px] border border-mist bg-white/60 p-5 lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate">
              Recent messages
            </h2>
            <Link
              href="/admin/messages"
              className="text-xs font-semibold text-brand"
            >
              Inbox
            </Link>
          </div>

          {recent.length ? (
            <ul className="mt-4 divide-y divide-mist">
              {recent.map((message) => (
                <li key={message.id} className="py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-ink">
                      {message.name}
                    </p>
                    <span className="text-[0.68rem] text-slate">
                      {message.createdAt?.slice(0, 10) ?? "No date"}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm leading-6 text-slate">
                    {message.message}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm leading-6 text-slate">
              No messages yet. The contact form writes here once delivery is
              configured.
            </p>
          )}
        </div>

        <div className="rounded-[24px] border border-mist bg-iris-soft/50 p-5 lg:col-span-5">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate">
            Operating notes
          </p>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate">
            <li className="flex gap-2">
              <Database className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              Firestore is the runtime content store. The seed remains the
              reviewable snapshot.
            </li>
            <li className="flex gap-2">
              <Award className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              Keep certificates unpublished until proof and verification URLs
              are supplied.
            </li>
            <li className="flex gap-2">
              <Inbox className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              Contact messages are stored server-side; client writes to the
              collection are denied.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
