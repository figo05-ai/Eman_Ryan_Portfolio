import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { ContactIcon } from "@/components/ui/ContactIcon";
import type { ContactChannel } from "@/lib/contact";

export function ContactCTA({ channels }: { channels: ContactChannel[] }) {
  const email = channels.find((channel) => channel.id === "email");
  const whatsapp = channels.find((channel) => channel.id === "whatsapp");

  return (
    <section
      id="contact"
      className="container-page scroll-mt-24 pb-16 md:pb-24"
    >
      <div
        className="relative overflow-hidden rounded-[30px] border border-iris/20 bg-iris-soft p-7 md:p-12 lg:p-14"
        data-reveal
      >
        <div className="dot-grid absolute inset-0 opacity-50" aria-hidden="true" />
        <div
          className="absolute -right-24 -top-24 size-80 rounded-full border border-brand/15"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-28 left-1/3 size-64 rounded-full border border-coral/20"
          aria-hidden="true"
        />

        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">
              <span className="signal-dot" aria-hidden="true" />
              07 — Contact
            </p>
            <h2 className="section-title mt-4 max-w-2xl text-section text-ink">
              Have a cloud challenge in mind?
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate">
              Let’s build something reliable. A clear problem, the constraints,
              and the outcome you need are enough to start.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate">
              No pitch deck required. No invented urgency.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            {email ? (
              <a
                href={email.href}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover lg:w-auto"
              >
                <Mail className="size-4" aria-hidden="true" />
                Email me
              </a>
            ) : (
              <Link
                href="/contact"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover lg:w-auto"
              >
                Start a conversation
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )}

            {whatsapp ? (
              <a
                href={whatsapp.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-brand/20 bg-white/65 px-6 text-sm font-semibold text-ink transition-colors hover:border-brand/40 hover:bg-white lg:w-auto"
              >
                <ContactIcon id="whatsapp" className="size-4" />
                WhatsApp
              </a>
            ) : (
              <Link
                href="/work"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-brand/20 bg-white/65 px-6 text-sm font-semibold text-ink transition-colors hover:border-brand/40 hover:bg-white lg:w-auto"
              >
                View selected work
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            )}

            <Link
              href="/contact"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand-hover"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Contact channels and form
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
