import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "iris" | "powder" | "coral" | "dark";

const tones: Record<Tone, string> = {
  neutral: "border-mist bg-white/70 text-slate",
  iris: "border-iris/20 bg-iris-soft text-iris",
  powder: "border-brand/15 bg-powder text-brand",
  coral: "border-coral/25 bg-white/70 text-ink",
  dark: "border-ink/10 bg-ink text-white",
};

export function Chip({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.72rem] font-medium leading-none",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
