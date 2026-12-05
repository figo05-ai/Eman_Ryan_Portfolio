import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isExternalUrl(href: string) {
  return /^https?:\/\//.test(href);
}

export function externalLinkProps(href: string) {
  return isExternalUrl(href)
    ? { target: "_blank", rel: "noreferrer noopener" }
    : {};
}

export function padNumber(value: number) {
  return String(value).padStart(2, "0");
}
