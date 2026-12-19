import Link from "next/link";
import { ArrowUp, ArrowUpRight, Download } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ContactIcon } from "@/components/ui/ContactIcon";
import { externalLinkRel, type ContactChannel } from "@/lib/contact";
import type { SiteProfile } from "@/lib/content/schema";
import { arabicIdentity, footerLinks, isPreviewBuild } from "@/lib/site";

export function SiteFooter({
  profile,
  contactChannels,
}: {
  profile: SiteProfile;
  contactChannels: ContactChannel[];
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-mist bg-ivory">
      <div className="container-page py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo imageClassName="h-9" />
            <p className="mt-6 max-w-sm text-sm leading-6 text-slate">
              {profile.positioning}
            </p>
            <p
              lang="ar"
              dir="rtl"
              className="mt-3 max-w-sm text-sm leading-7 text-slate"
            >
              {arabicIdentity.name} — مهندسة <bdi lang="en">Cloud</bdi> و
              <bdi lang="en">DevSecOps</bdi>
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/resume"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-mist bg-white/70 px-4 text-sm font-semibold text-ink transition-colors hover:border-brand/30 hover:bg-white"
              >
                <Download className="size-4" aria-hidden="true" />
                CV & downloads
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-mist bg-white/70 px-4 text-sm font-semibold text-ink transition-colors hover:border-brand/30 hover:bg-white"
              >
                Contact
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 md:col-span-7">
            {footerLinks.map((column) => (
              <div key={column.title}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.href}`}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-8 border-t border-mist pt-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate">
              Elsewhere
            </h2>
            {contactChannels.length ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {contactChannels.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      channel.href.startsWith("http")
                        ? externalLinkRel(channel.id)
                        : undefined
                    }
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-mist bg-white/60 px-3.5 text-sm text-slate transition-colors hover:border-brand/30 hover:text-ink"
                  >
                    <ContactIcon id={channel.id} className="size-4" />
                    {channel.label}
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-4 max-w-md text-sm leading-6 text-slate">
                Public contact and social links are pending owner approval. The
                contact page will show them once they are approved.
              </p>
            )}
          </div>

          <a
            href="#top"
            className="inline-flex min-h-10 items-center gap-2 self-start rounded-full border border-mist bg-white/60 px-4 text-sm font-medium text-slate transition-colors hover:border-brand/30 hover:text-ink md:self-auto"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
            Back to top
          </a>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-mist pt-6 text-xs text-slate md:flex-row md:items-center md:justify-between">
          <p>
            © {year} Eman Ryan. Cloud & DevSecOps Engineer.
          </p>
          <p>
            Built with Next.js, TypeScript, and Firebase.
          </p>
        </div>

        {isPreviewBuild ? (
          <div className="mt-4 flex items-center gap-2 text-xs text-slate">
            <span className="signal-dot" aria-hidden="true" />
            <span>
              Preview build — content, links, and credentials are pending owner
              approval. This build is excluded from search engines.
            </span>
          </div>
        ) : null}
      </div>
    </footer>
  );
}
