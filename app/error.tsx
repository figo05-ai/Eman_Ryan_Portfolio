"use client";

import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="container-page flex min-h-[70vh] flex-col justify-center py-16">
      <p className="eyebrow">
        <span className="signal-dot" aria-hidden="true" />
        Something went wrong
      </p>
      <h1 className="display mt-5 max-w-2xl text-section text-ink">
        The page could not finish rendering.
      </h1>
      <p className="mt-4 max-w-xl text-base leading-8 text-slate">
        Try the action again. If it keeps failing, the contact route is still
        available.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-mist bg-white/70 px-5 text-sm font-semibold text-ink transition-colors hover:border-brand/30"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back home
        </Link>
      </div>
      {error.digest ? (
        <p className="mt-6 font-mono text-xs text-slate">
          Reference: {error.digest}
        </p>
      ) : null}
    </section>
  );
}
