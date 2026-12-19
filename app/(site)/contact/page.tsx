import type { Metadata } from "next";
import { ArrowUpRight, Clock, Lock } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/content/PageHero";
import { ContactIcon } from "@/components/ui/ContactIcon";
import {
  externalLinkRel,
  getContactChannels,
  isContactFormConfigured,
} from "@/lib/contact";
import { getSiteProfile } from "@/lib/content/repository";
import type { ContactChannelId } from "@/lib/contact";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Eman Ryan about cloud infrastructure, DevOps, release automation, and security work.",
  path: "/contact",
});

const pendingChannels: { id: ContactChannelId; label: string }[] = [
  { id: "email", label: "Email" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "telegram", label: "Telegram" },
  { id: "phone", label: "Phone" },
  { id: "facebook", label: "Facebook" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "github", label: "GitHub" },
];

const expectations = [
  "The system or constraint you are working with.",
  "What “reliable” means for this case.",
  "The timeline and any hard limits.",
  "Links to a repository, diagram, or error you can share.",
];

export default async function ContactPage() {
  const profile = await getSiteProfile();
  const channels = getContactChannels(profile.contact);
  const deliveryConfigured = isContactFormConfigured();

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell me what needs to be reliable."
        intro="A clear problem, the constraints, and the outcome you need are enough to start. Email, phone, GitHub, and LinkedIn are available below."
        aside={
          <div className="flex items-start gap-3 rounded-2xl border border-mist bg-white/70 p-4 text-sm leading-6 text-slate">
            <Clock className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
            <p>
              No guaranteed response time is published. The form stores the
              message; a reply follows when the inbox is reviewed.
            </p>
          </div>
        }
      />

      <div className="container-page py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-5">
            <div className="min-w-0 rounded-[30px] border border-mist bg-white/65 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">
                Direct channels
              </p>

              {channels.length ? (
                <div className="mt-4 space-y-2">
                  {channels.map((channel) => (
                    <a
                      key={channel.id}
                      href={channel.href}
                      target={
                        channel.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        channel.href.startsWith("http")
                          ? externalLinkRel(channel.id)
                          : undefined
                      }
                      className="group flex min-h-14 min-w-0 items-center gap-3 rounded-2xl border border-mist bg-ivory/70 px-4 py-3 transition-colors hover:border-brand/30 hover:bg-white"
                    >
                      <span className="flex size-9 items-center justify-center rounded-full bg-iris-soft text-brand">
                        <ContactIcon id={channel.id} className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-ink">
                          {channel.label}
                        </span>
                        {channel.display ? (
                          <span className="block break-all text-xs text-slate">
                            {channel.display}
                          </span>
                        ) : null}
                      </span>
                      <ArrowUpRight
                        className="ml-auto size-4 shrink-0 text-slate transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              ) : (
                <div className="mt-4">
                  <p className="text-sm leading-6 text-slate">
                    Public contact details are pending owner approval. The
                    channels below will be enabled when the approved links are
                    supplied.
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {pendingChannels.map((channel) => (
                      <div
                        key={channel.id}
                        className="flex min-h-11 items-center gap-2 rounded-xl border border-dashed border-mist bg-ivory/60 px-3 text-xs text-slate"
                      >
                        <ContactIcon id={channel.id} className="size-3.5" />
                        {channel.label}
                        <Lock className="ml-auto size-3" aria-hidden="true" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 border-t border-mist pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                  What to include
                </p>
                <ul className="mt-3 space-y-2">
                  {expectations.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-6 text-slate">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-coral" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 rounded-[20px] border border-mist bg-ivory/70 p-5 text-sm leading-6 text-slate">
              <p className="font-semibold text-ink">Privacy</p>
              <p className="mt-1.5">
                Messages are stored only to respond to the inquiry. They are not
                added to a newsletter or a marketing list.
              </p>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <ContactForm deliveryConfigured={deliveryConfigured} />
          </div>
        </div>
      </div>
    </>
  );
}
