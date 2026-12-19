import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Download,
  FileText,
  Lock,
  Mail,
} from "lucide-react";
import { PageHero } from "@/components/content/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSiteProfile } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "CV & Downloads",
  description:
    "Approved CV, cover letter, and certificate downloads for Eman Ryan. Documents are published only after owner approval.",
  path: "/resume",
});

const coverage = [
  "Cloud and DevOps engineering scope",
  "Linux, containers, and reverse proxies",
  "CI/CD, release paths, and rollback",
  "AWS delivery and edge services",
  "Security controls and backup/restore",
  "Selected case studies and outcomes",
];

export default async function ResumePage() {
  const profile = await getSiteProfile();
  const cvReady = Boolean(profile.downloads.cv);
  const coverLetterReady = Boolean(profile.downloads.coverLetter);

  return (
    <>
      <PageHero
        eyebrow="CV & downloads"
        title="The one-page version."
        intro="Approved documents only. The CV, cover letter, and certificates are published here after the owner has reviewed them for public distribution."
        aside={
          <div className="rounded-2xl border border-mist bg-white/70 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
              Document policy
            </p>
            <p className="mt-2 text-sm leading-6 text-slate">
              No unrestricted archive of personal documents. Each file is
              published individually with a clear label.
            </p>
          </div>
        }
      />

      <div className="container-page py-10 md:py-14">
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-[30px] border border-mist bg-white/70 p-6 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <span className="flex size-12 items-center justify-center rounded-full bg-iris-soft text-brand">
                <FileText className="size-5" aria-hidden="true" />
              </span>
              <span className="rounded-full border border-mist bg-ivory px-2.5 py-1 text-[0.65rem] font-medium text-slate">
                {cvReady ? "Approved" : "Pending owner approval"}
              </span>
            </div>
            <h2 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-ink">
              Curriculum vitae
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate">
              The current CV, supplied by the owner for public download.
            </p>
            <div className="mt-6">
              {cvReady ? (
                <a
                  href={profile.downloads.cv as string}
                  download
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Download CV (PDF)
                </a>
              ) : (
                <div className="rounded-2xl border border-dashed border-mist bg-ivory/70 px-4 py-4">
                  <p className="flex items-center gap-2 text-sm font-medium text-ink">
                    <Lock className="size-4" aria-hidden="true" />
                    The approved PDF is not published yet.
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-slate">
                    The download button will be enabled when the owner supplies
                    the reviewed file.
                  </p>
                </div>
              )}
            </div>
          </article>

          <article
            id="cover-letter"
            className="scroll-mt-28 rounded-[30px] border border-mist bg-white/70 p-6 md:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="flex size-12 items-center justify-center rounded-full bg-powder text-brand">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <span className="rounded-full border border-mist bg-ivory px-2.5 py-1 text-[0.65rem] font-medium text-slate">
                {coverLetterReady ? "Approved" : "Pending owner approval"}
              </span>
            </div>
            <h2 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-ink">
              General cover letter
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate">
              A general introduction for roles and collaborations. Tailored
              letters are written per opportunity, not faked on the site.
            </p>
            <div className="mt-6">
              {coverLetterReady ? (
                <a
                  href={profile.downloads.coverLetter as string}
                  download
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-mist bg-white/70 px-5 text-sm font-semibold text-ink transition-colors hover:border-brand/30"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Download cover letter (PDF)
                </a>
              ) : (
                <div className="rounded-2xl border border-dashed border-mist bg-ivory/70 px-4 py-4">
                  <p className="flex items-center gap-2 text-sm font-medium text-ink">
                    <Lock className="size-4" aria-hidden="true" />
                    The approved PDF is not published yet.
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-slate">
                    A general letter will appear here once it is approved.
                  </p>
                </div>
              )}
            </div>
          </article>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-12">
          <article className="rounded-[20px] border border-mist bg-ivory/70 p-6 md:col-span-7">
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink">
              What the CV covers
            </h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {coverage.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-6 text-slate">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-coral" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="flex flex-col justify-between rounded-[20px] border border-mist bg-white/70 p-6 md:col-span-5">
            <div>
              <span className="flex size-10 items-center justify-center rounded-full bg-iris-soft text-brand">
                <Award className="size-[18px]" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-ink">
                Certificates
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate">
                Credential records are published individually after the issuer
                and proof are verified.
              </p>
            </div>
            <Link
              href="/certifications"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
            >
              View certifications
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </article>
        </div>

        <section className="mt-10">
          <SectionHeading
            eyebrow="Need a copy?"
            title="Request the approved document."
            intro="If you need the CV before it is published, use the contact route. The owner controls what is shared and with whom."
            action={
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Contact
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />
        </section>
      </div>
    </>
  );
}
