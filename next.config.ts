import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV === "development";
const authEmulator = process.env.NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST;
const storageEmulator =
  process.env.FIREBASE_STORAGE_EMULATOR_HOST ??
  process.env.STORAGE_EMULATOR_HOST;
const storageEmulatorUrl = storageEmulator
  ? storageEmulator.startsWith("http")
    ? storageEmulator
    : `http://${storageEmulator}`
  : null;
const storageEmulatorParsed = storageEmulatorUrl
  ? new URL(storageEmulatorUrl)
  : null;

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  `img-src 'self' data: blob: https://firebasestorage.googleapis.com https://res.cloudinary.com${
    storageEmulatorUrl ? ` ${storageEmulatorUrl}` : ""
  }`,
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""}`,
  `connect-src 'self' https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://firebasestorage.googleapis.com https://*.googleapis.com${
    authEmulator ? ` ${authEmulator} ws://127.0.0.1:9099` : ""
  }${storageEmulatorUrl ? ` ${storageEmulatorUrl}` : ""}`,
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  serverExternalPackages: ["firebase-admin"],
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      ...(storageEmulator
        ? [
            {
              protocol: "http" as const,
              hostname: storageEmulatorParsed?.hostname ?? "127.0.0.1",
              port: storageEmulatorParsed?.port ?? "",
            },
          ]
        : []),
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
