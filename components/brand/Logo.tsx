import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  priority = false,
  className,
  imageClassName,
}: {
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="Eman Ryan — home"
      className={cn("inline-flex items-center", className)}
    >
      <Image
        src="/brand/eman-ryan-logo.svg"
        alt="Eman Ryan"
        width={750}
        height={160}
        priority={priority}
        unoptimized
        className={cn("h-9 w-auto md:h-10", imageClassName)}
      />
    </Link>
  );
}
