import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { Github, Heart } from "lucide-react";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import FirebaseAnalytics from "@/components/FirebaseAnalytics";
import MobileNav from "@/components/MobileNav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://universal-installer.pwhs.app";
const SITE_NAME = "Universal Installer";
const SITE_DESCRIPTION =
  "100% ad-free Android APK, XAPK & Split APK installer for Phone, Android TV & Wear OS. Includes a deep APK Analyzer & Inspector (AndroidManifest.xml, 16 KB page size checker, Exodus trackers), 1-tap APK Extractor & backup, AppShield 650 MB security scanner, Quick Drop, and silent installs via Shizuku, Root & Dhizuku.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Universal Installer — Ad-Free APK, XAPK & Split APK Installer",
    template: "%s · Universal Installer",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Universal Installer",
    "APK installer",
    "APKS installer",
    "XAPK installer",
    "APKM installer",
    "ad-free APK installer",
    "APK analyzer",
    "APK extractor",
    "APK backup",
    "APK inspector",
    "16 KB page size checker",
    "AndroidManifest viewer",
    "app debloater",
    "APK share",
    "send APK to TV",
    "sideload Android",
    "AppShield",
    "Quick Drop",
    "Material 3 Expressive",
    "Wear OS APK installer",
    "Wear OS package installer",
    "Android TV APK installer",
    "installer profiles",
    "split APK installer",
    "Android package installer",
    "silent install Android",
    "Shizuku installer",
    "Root installer",
    "Dhizuku installer",
    "APKPure installer",
    "APKMirror installer",
    "VirusTotal APK scan",
    "LAN APK share",
    "open source APK installer",
    "best android package manager",
    "app.pwhs.universalinstaller",
  ],
  authors: [{ name: "pass-with-high-score", url: "https://github.com/pass-with-high-score" }],
  creator: "pass-with-high-score",
  publisher: "pass-with-high-score",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Universal Installer — Ad-Free APK, XAPK & Split APK Installer",
    description: SITE_DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: "/images/featureGraphic.png",
        width: 1024,
        height: 500,
        alt: "Universal Installer — ad-free Android APK, XAPK & Split APK installer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Universal Installer — Ad-Free APK, XAPK & Split APK Installer",
    description: SITE_DESCRIPTION,
    images: ["/images/featureGraphic.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  other: {
    "google-play-app": "app-id=app.pwhs.universalinstaller",
    "apple-mobile-web-app-title": "Universal Installer",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[--background] text-[--foreground]">
        <header className="sticky top-0 z-30 border-b border-black/5 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-black/60">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <Link href="/" className="flex min-w-0 items-center gap-2.5">
              <Image
                src="/images/icon.png"
                alt="Universal Installer icon"
                width={32}
                height={32}
                className="h-8 w-8 flex-none rounded-lg"
              />
              <span className="truncate text-sm font-semibold tracking-tight sm:text-base">
                Universal Installer
              </span>
            </Link>
            {/* Desktop links. Below md these are not hidden one by one any more — they all
                live in MobileNav, so nothing becomes unreachable on a phone. */}
            <nav className="hidden items-center gap-1 text-sm font-medium md:flex md:gap-2">
              <Link
                href="/#features"
                className="rounded-full px-3 py-1.5 text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
              >
                Features
              </Link>
              <Link
                href="/guide"
                className="rounded-full px-3 py-1.5 text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
              >
                Guide
              </Link>
              <Link
                href="/blog"
                className="rounded-full px-3 py-1.5 text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
              >
                Blog
              </Link>
              <Link
                href="/tools/apk-analyzer"
                className="rounded-full px-3 py-1.5 text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
              >
                APK Analyzer
              </Link>
              <Link
                href="/errors"
                className="rounded-full px-3 py-1.5 text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
              >
                Errors
              </Link>
              <Link
                href="/privacy"
                className="rounded-full px-3 py-1.5 text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="rounded-full px-3 py-1.5 text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
              >
                Terms
              </Link>
              <a
                href="https://github.com/sponsors/pass-with-high-score"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sponsor on GitHub"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-pink-500/30 bg-pink-50 px-3 text-pink-700 hover:border-pink-500/50 hover:bg-pink-100 dark:border-pink-400/30 dark:bg-pink-500/10 dark:text-pink-300 dark:hover:bg-pink-500/15"
              >
                <Heart size={16} aria-hidden className="fill-current" />
                Sponsor
              </a>
              <a
                href="https://github.com/pass-with-high-score/universal-installer"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View on GitHub"
                className="ml-1 inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-[color:var(--brand)] px-4 text-white hover:bg-[color:var(--brand-dark)]"
              >
                <Github size={16} aria-hidden />
                GitHub
              </a>
            </nav>
            <MobileNav />
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-black/5 dark:border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:text-zinc-400">
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/icon.png"
                alt=""
                width={24}
                height={24}
                className="rounded-md"
              />
              <span>© {new Date().getFullYear()} Universal Installer</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href="/privacy" className="hover:text-zinc-900 dark:hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-zinc-900 dark:hover:text-white">
                Terms of Service
              </Link>
              <Link href="/guide" className="hover:text-zinc-900 dark:hover:text-white">
                Guide
              </Link>
              <Link href="/blog" className="hover:text-zinc-900 dark:hover:text-white">
                Blog
              </Link>
              <Link href="/errors" className="hover:text-zinc-900 dark:hover:text-white">
                Install errors
              </Link>
              <Link href="/tools/apk-analyzer" className="hover:text-zinc-900 dark:hover:text-white">
                APK Analyzer
              </Link>
              <a
                href="https://github.com/pass-with-high-score/universal-installer"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-white"
              >
                <Github size={14} aria-hidden />
                Source
              </a>
              <a
                href="https://github.com/sponsors/pass-with-high-score"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-pink-600 hover:text-pink-700 dark:text-pink-400 dark:hover:text-pink-300"
              >
                <Heart size={14} aria-hidden className="fill-current" />
                Sponsor
              </a>
            </div>
          </div>
        </footer>
        <Analytics />
        <FirebaseAnalytics />
        
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=G-VLJ49QZX1P`}
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-VLJ49QZX1P');
            `,
          }}
        />
      </body>
    </html>
  );
}
