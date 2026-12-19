"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Download,
  Menu,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { ContactIcon } from "@/components/ui/ContactIcon";
import { externalLinkRel, type ContactChannel } from "@/lib/contact";
import { navItems, workLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader({
  socialLinks,
  cvUrl,
}: {
  socialLinks: ContactChannel[];
  cvUrl: string | null;
}) {
  const pathname = usePathname();
  const [workOpen, setWorkOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const workMenuRef = useRef<HTMLDivElement>(null);
  const workButtonRef = useRef<HTMLButtonElement>(null);
  const mobileDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    // Close transient navigation state after a client-side route change.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWorkOpen(false);
    setMobileOpen(false);
    if (mobileDialogRef.current?.open) {
      mobileDialogRef.current.close();
    }
  }, [pathname]);

  useEffect(() => {
    if (!workOpen) return;

    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (
        workMenuRef.current?.contains(target) ||
        workButtonRef.current?.contains(target)
      ) {
        return;
      }
      setWorkOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setWorkOpen(false);
        workButtonRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [workOpen]);

  function openMobileMenu() {
    setMobileOpen(true);
    mobileDialogRef.current?.showModal();
  }

  function closeMobileMenu() {
    mobileDialogRef.current?.close();
    setMobileOpen(false);
  }

  function isActive(href: string, match: readonly string[]) {
    return match.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
    );
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-mist/80 bg-ivory/85 backdrop-blur-xl">
        <div className="container-page flex h-[72px] items-center justify-between gap-6">
          <Logo priority imageClassName="h-8 md:h-9" />

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 min-[900px]:flex"
          >
            <div className="relative" ref={workMenuRef}>
              <div className="flex items-center">
                <Link
                  href="/work"
                  className={cn(
                    "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                    isActive("/work", ["/work", "/labs"])
                      ? "text-ink"
                      : "text-slate hover:text-ink",
                  )}
                  aria-current={
                    isActive("/work", ["/work", "/labs"])
                      ? "page"
                      : undefined
                  }
                >
                  Work
                </Link>
                <button
                  ref={workButtonRef}
                  type="button"
                  aria-label="Open work menu"
                  aria-expanded={workOpen}
                  aria-controls="work-menu"
                  onClick={() => setWorkOpen((open) => !open)}
                  className="rounded-full p-1.5 text-slate transition-colors hover:bg-white/70 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                >
                  <ChevronDown
                    className={cn(
                      "size-3.5 transition-transform duration-200",
                      workOpen && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {workOpen ? (
                <div
                  id="work-menu"
                  aria-label="Work categories"
                  className="absolute left-0 top-full mt-3 w-56 rounded-2xl border border-mist bg-white p-2 shadow-[0_24px_60px_-30px_rgba(32,39,71,0.35)]"
                >
                  {workLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setWorkOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-slate transition-colors hover:bg-ivory hover:text-ink"
                    >
                      {link.label}
                      <span
                        className="size-1.5 rounded-full bg-coral/70"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>

            {navItems
              .filter((item) => item.label !== "Work")
              .map((item) => {
                const active =
                  item.label === "Expertise"
                    ? false
                    : isActive(item.href, item.match);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "text-ink"
                        : "text-slate hover:text-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
          </nav>

          <div className="flex items-center gap-2">
            {cvUrl ? (
              <a
                href={cvUrl}
                download
                className={buttonClasses({
                  size: "sm",
                  className: "px-3.5 sm:px-5",
                })}
              >
                <Download className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline">Download CV</span>
                <span className="sm:hidden">CV</span>
              </a>
            ) : (
              <ButtonLink
                href="/resume"
                size="sm"
                className="px-3.5 sm:px-5"
              >
                <Download className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline">Download CV</span>
                <span className="sm:hidden">CV</span>
              </ButtonLink>
            )}
            <button
              type="button"
              onClick={openMobileMenu}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="inline-flex size-11 items-center justify-center rounded-full border border-mist bg-white/70 text-ink transition-colors hover:border-brand/30 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 min-[900px]:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={mobileDialogRef}
        onClose={() => setMobileOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none border-0 bg-ivory p-0 text-ink backdrop:bg-ink/30 backdrop:backdrop-blur-sm"
        aria-label="Mobile navigation"
      >
        <div className="flex min-h-dvh flex-col">
          <div className="container-page flex h-[72px] items-center justify-between border-b border-mist">
            <Logo imageClassName="h-8" />
            <button
              type="button"
              onClick={closeMobileMenu}
              aria-label="Close menu"
              className="inline-flex size-11 items-center justify-center rounded-full border border-mist bg-white/70 text-ink transition-colors hover:border-brand/30 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="container-page flex flex-1 flex-col gap-1 py-8"
          >
            {[
              { href: "/work", label: "Work" },
              { href: "/labs", label: "Labs" },
              { href: "/about", label: "About" },
              { href: "/about#expertise", label: "Expertise" },
              { href: "/certifications", label: "Certifications" },
              { href: "/stories", label: "Engineer stories" },
              { href: "/contact", label: "Contact" },
            ].map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className="flex items-center justify-between border-b border-mist/70 py-4 text-2xl font-semibold tracking-[-0.03em] text-ink"
              >
                <span>{item.label}</span>
                <span className="text-xs font-medium tabular-nums text-slate">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </Link>
            ))}
          </nav>

          <div className="container-page space-y-5 border-t border-mist py-6">
            {cvUrl ? (
              <a
                href={cvUrl}
                download
                onClick={closeMobileMenu}
                className={buttonClasses({ className: "w-full" })}
              >
                <Download className="size-4" aria-hidden="true" />
                Download CV
              </a>
            ) : (
              <ButtonLink
                href="/resume"
                className="w-full"
                onClick={closeMobileMenu}
              >
                <Download className="size-4" aria-hidden="true" />
                Download CV
              </ButtonLink>
            )}

            {socialLinks.length ? (
              <div className="flex flex-wrap items-center gap-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel={externalLinkRel(link.id)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-mist bg-white/70 px-4 text-sm font-medium text-slate transition-colors hover:border-brand/30 hover:text-ink"
                  >
                    <ContactIcon id={link.id} className="size-4" />
                    {link.label}
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate">
                Public social links are pending owner approval.
              </p>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
