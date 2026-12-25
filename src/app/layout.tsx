import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { Github, Heart } from "lucide-react";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import FirebaseAnalytics from "@/components/FirebaseAnalytics";
import MobileNav from "@/components/MobileNav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  weight: ["600", "700", "800"],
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
      className={`${geistSans.variable} ${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-orange-200 selection:text-orange-950 dark:selection:bg-orange-500/30 dark:selection:text-orange-100">
        <header className="sticky top-0 z-30 border-b border-[color:var(--border-subtle)] bg-[color:var(--background)]/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <Link href="/" className="flex min-w-0 items-center gap-2.5 group">
              <Image
                src="/images/icon.png"
                alt="Universal Installer icon"
                width={34}
                height={34}
                className="h-8.5 w-8.5 flex-none rounded-xl shadow-sm transition-transform group-hover:scale-105"
              />
              <span className="truncate text-sm font-bold tracking-tight font-display sm:text-base">
                Universal Installer
              </span>
            </Link>
            {/* Streamlined desktop nav — legal links live in the footer */}
            <nav className="hidden items-center gap-1 text-sm font-medium md:flex">
              <Link
                href="/#features"
                className="rounded-full px-3.5 py-1.5 text-stone-600 transition-colors hover:bg-[color:var(--surface-soft)] hover:text-stone-900 dark:text-stone-300 dark:hover:text-white"
              >
                Features
              </Link>
              <Link
                href="/guide"
                className="rounded-full px-3.5 py-1.5 text-stone-600 transition-colors hover:bg-[color:var(--surface-soft)] hover:text-stone-900 dark:text-stone-300 dark:hover:text-white"
              >
                Guide
              </Link>
              <Link
                href="/blog"
                className="rounded-full px-3.5 py-1.5 text-stone-600 transition-colors hover:bg-[color:var(--surface-soft)] hover:text-stone-900 dark:text-stone-300 dark:hover:text-white"
              >
                Blog
              </Link>
              <Link
                href="/tools/apk-analyzer"
                className="rounded-full px-3.5 py-1.5 text-stone-600 transition-colors hover:bg-[color:var(--surface-soft)] hover:text-stone-900 dark:text-stone-300 dark:hover:text-white"
              >
                APK Analyzer
              </Link>
              <Link
                href="/errors"
                className="rounded-full px-3.5 py-1.5 text-stone-600 transition-colors hover:bg-[color:var(--surface-soft)] hover:text-stone-900 dark:text-stone-300 dark:hover:text-white"
              >
                Errors
              </Link>
              <div className="ml-2 flex items-center gap-2 border-l border-[color:var(--border-subtle)] pl-3">
                <a
                  href="https://github.com/pass-with-high-score/universal-installer"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View source on GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--border-subtle)] bg-[color:var(--surface)] text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
                >
                  <Github size={16} aria-hidden />
                </a>
                <Link
                  href="/#download"
                  className="inline-flex h-9 items-center justify-center rounded-full bg-[color:var(--brand)] px-4 font-semibold text-white shadow-sm transition-all hover:bg-[color:var(--brand-dark)] active:scale-95"
                >
                  Download
                </Link>
              </div>
            </nav>
            <MobileNav />
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[color:var(--border-subtle)] bg-[color:var(--surface-soft)]/60">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-3">
                <Link href="/" className="inline-flex items-center gap-2.5">
                  <Image
                    src="/images/icon.png"
                    alt=""
                    width={28}
                    height={28}
                    className="rounded-lg shadow-sm"
                  />
                  <span className="font-bold tracking-tight font-display">
                    Universal Installer
                  </span>
                </Link>
                <p className="text-sm leading-6 text-stone-600 dark:text-stone-400">
                  100% ad-free, GPL-3.0 open-source APK, XAPK &amp; Split APK installer for Phone, Android TV, and Wear OS.
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Product
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-stone-600 dark:text-stone-300">
                  <li>
                    <Link href="/#features" className="hover:text-[color:var(--brand)]">
                      Features
                    </Link>
                  </li>
                  <li>
                    <Link href="/#download" className="hover:text-[color:var(--brand)]">
                      Download
                    </Link>
                  </li>
                  <li>
                    <Link href="/tools/apk-analyzer" className="hover:text-[color:var(--brand)]">
                      Browser APK Analyzer
                    </Link>
                  </li>
                  <li>
                    <a
                      href="https://github.com/pass-with-high-score/universal-installer/releases/latest"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[color:var(--brand)]"
                    >
                      Release Notes
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Resources
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-stone-600 dark:text-stone-300">
                  <li>
                    <Link href="/guide" className="hover:text-[color:var(--brand)]">
                      User Guide
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog" className="hover:text-[color:var(--brand)]">
                      Blog &amp; Guides
                    </Link>
                  </li>
                  <li>
                    <Link href="/errors" className="hover:text-[color:var(--brand)]">
                      Install Error Reference
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Community &amp; Legal
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-stone-600 dark:text-stone-300">
                  <li>
                    <a
                      href="https://github.com/pass-with-high-score/universal-installer"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[color:var(--brand)]"
                    >
                      <Github size={14} aria-hidden />
                      GitHub Source
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://t.me/blockads_android_chat"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[color:var(--brand)]"
                    >
                      Telegram Community
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/sponsors/pass-with-high-score"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-pink-600 hover:text-pink-700 dark:text-pink-400"
                    >
                      <Heart size={14} aria-hidden className="fill-current" />
                      Sponsor on GitHub
                    </a>
                  </li>
                  <li>
                    <Link href="/privacy" className="hover:text-[color:var(--brand)]">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms" className="hover:text-[color:var(--brand)]">
                      Terms of Service
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-2 border-t border-[color:var(--border-subtle)] pt-6 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between dark:text-stone-500">
              <span>© {new Date().getFullYear()} Universal Installer · NQM Innovation Lab</span>
              <span>Open source under GPL-3.0</span>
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
