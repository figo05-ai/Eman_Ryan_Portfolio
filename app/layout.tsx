import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import {
  isPreviewBuild,
  siteDescription,
  siteName,
  siteRole,
  siteUrl,
} from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — ${siteRole}`,
    template: `%s — ${siteName}`,
  },
  description: siteDescription,
  applicationName: `${siteName} Portfolio`,
  authors: [{ name: siteName }],
  creator: siteName,
  category: "technology",
  keywords: [
    "Eman Ryan",
    "Cloud Engineer",
    "DevOps Engineer",
    "DevSecOps",
    "Linux",
    "AWS",
    "Docker",
    "CI/CD",
    "Infrastructure",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: `${siteName} — ${siteRole}`,
    title: `${siteName} — ${siteRole}`,
    description: siteDescription,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${siteName} — ${siteRole}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} — ${siteRole}`,
    description: siteDescription,
    images: ["/og.png"],
  },
  robots: isPreviewBuild
    ? { index: false, follow: false, nocache: true }
    : { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF9F6",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
      </head>
      <body id="top" className="bg-ivory text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
