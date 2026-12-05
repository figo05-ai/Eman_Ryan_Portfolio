import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(237,233,255,0.8),transparent_42%)]"
        aria-hidden="true"
      />
      <div className="container-page relative flex min-h-[70vh] flex-col justify-center py-16">
        <p className="eyebrow">
          <span className="signal-dot" aria-hidden="true" />
          404
        </p>
        <h1 className="display mt-5 max-w-2xl text-hero text-ink">
          This page is off the map.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-8 text-slate">
          The link may be old, unpublished, or renamed. The work and the contact
          route are still here.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back home
          </Link>
          <Link
            href="/work"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-mist bg-white/70 px-5 text-sm font-semibold text-ink transition-colors hover:border-brand/30"
          >
            View the work
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
