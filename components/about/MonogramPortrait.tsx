import Image from "next/image";
import type { SiteProfile } from "@/lib/content/schema";

export function MonogramPortrait({
  profile,
  className,
}: {
  profile: SiteProfile;
  className?: string;
}) {
  return (
    <div
      className={
        className ??
        "relative aspect-[4/5] overflow-hidden rounded-[30px] border border-mist bg-iris-soft"
      }
    >
      <div className="dot-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="absolute -right-16 -top-16 size-64 rounded-full border border-brand/15"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -left-20 size-72 rounded-full border border-iris/15"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.85),transparent_55%)]" />

      {profile.portraitUrl ? (
        <Image
          src={profile.portraitUrl}
          alt={`Portrait of ${profile.displayName}`}
          fill
          sizes="(max-width: 768px) 100vw, 40vw"
          className="object-cover"
        />
      ) : (
        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
          <div className="flex size-40 items-center justify-center rounded-full border border-white/80 bg-white/55 shadow-[0_24px_60px_-30px_rgba(32,39,71,0.4)] backdrop-blur-sm">
            <Image
              src="/brand/eman-ryan-icon.svg"
              alt={`${profile.displayName} monogram`}
              width={225}
              height={160}
              unoptimized
              className="h-auto w-28"
            />
          </div>
          <p className="mt-8 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brand">
            Cloud / DevOps / Security
          </p>
          <p className="mt-2 max-w-[16rem] text-sm leading-6 text-slate">
            The ER mark is the portrait for now: a connected path, not a stock
            face.
          </p>
        </div>
      )}

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-full border border-white/70 bg-white/65 px-3.5 py-2 backdrop-blur">
        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-slate">
          {profile.role}
        </span>
        <span className="size-1.5 rounded-full bg-coral" aria-hidden="true" />
      </div>
    </div>
  );
}
