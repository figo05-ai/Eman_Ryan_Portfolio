import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CredentialCard } from "@/components/content/CredentialCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Certification } from "@/lib/content/schema";

export function CredentialsPreview({
  certifications,
}: {
  certifications: Certification[];
}) {
  return (
    <section
      id="credentials"
      className="scroll-mt-24 border-y border-mist bg-powder/45"
    >
      <div className="container-page section">
        <SectionHeading
          eyebrow="05 — Credentials"
          title="Learning, on the record."
          intro="Certificates and verification links are published only after the issuer and proof are approved. Course completions are labeled as courses."
          action={
            <Link
              href="/certifications"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-mist bg-white/70 px-4 text-sm font-semibold text-ink transition-colors hover:border-brand/30 hover:bg-white"
            >
              View all credentials
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />

        {certifications.length ? (
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {certifications.slice(0, 3).map((certification, index) => (
              <div
                key={certification.id}
                data-reveal
                style={
                  {
                    "--reveal-delay": `${index * 70}ms`,
                  } as React.CSSProperties
                }
              >
                <CredentialCard certification={certification} compact />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-[28px] border border-dashed border-mist bg-white/50 p-8">
            <p className="text-sm leading-7 text-slate">
              Credentials are being verified before publication. This section
              stays empty until the owner supplies the issuer, date, and proof.
            </p>
          </div>
        )}

        {certifications.some((item) => item.status !== "verified") ? (
          <p className="mt-6 max-w-3xl text-xs leading-5 text-slate">
            Preview note: credential records shown above are candidate entries
            from the owner’s CV and are not presented as verified certifications
            until proof is approved.
          </p>
        ) : null}
      </div>
    </section>
  );
}
