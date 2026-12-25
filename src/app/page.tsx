import Image from "next/image";
import Link from "next/link";
import TrackedLink from "@/components/TrackedLink";
import ShowcaseGallery, { type GalleryItem } from "@/components/ShowcaseGallery";
import {
  Github,
  Heart,
  ShieldCheck,
  Download,
  Share2,
  Star,
  Check,
  X,
  ScanSearch,
  Layers,
  Zap,
  Archive,
  ArrowRight,
  BookOpen,
  AlertTriangle,
  Lock,
  Send,
  Quote,
} from "lucide-react";
import { FaGooglePlay } from "react-icons/fa";
import { SiFdroid } from "react-icons/si";

const phoneScreenshots: GalleryItem[] = [
  {
    src: "/images/phoneScreenshots/1.jpg",
    alt: "Universal Installer v2.3.1 Install Package screen with Warm Ivory Material 3 Expressive UI",
    label: "Install Package",
    width: 720,
    height: 1544,
  },
  {
    src: "/images/phoneScreenshots/2.jpg",
    alt: "Manage apps tab showing user, system, disabled, and blocked filters",
    label: "Manage Apps",
    width: 720,
    height: 1544,
  },
  {
    src: "/images/phoneScreenshots/3.jpg",
    alt: "App action sheet with Extract, APK Inspector, AppShield, QuickDrop, Send to TV, and APKMirror",
    label: "App Actions",
    width: 720,
    height: 1544,
  },
  {
    src: "/images/phoneScreenshots/4.jpg",
    alt: "APK Inspector overview showing 16 KB Ready badge, APK size breakdown, and SDK levels",
    label: "APK Inspector",
    width: 720,
    height: 1544,
  },
  {
    src: "/images/phoneScreenshots/5.jpg",
    alt: "Security tab with AppShield scan, manifest security flags, 16 KB page size check, and Exodus trackers",
    label: "Security & 16 KB Check",
    width: 720,
    height: 1544,
  },
  {
    src: "/images/phoneScreenshots/6.jpg",
    alt: "Signature tab with v2/v3 signing schemes and SHA-256, SHA-1, and MD5 certificate fingerprints",
    label: "Signing Certificate",
    width: 720,
    height: 1544,
  },
  {
    src: "/images/phoneScreenshots/7.jpg",
    alt: "Decoded AndroidManifest.xml viewer with search, wrap, copy, and save controls",
    label: "Manifest Viewer",
    width: 720,
    height: 1544,
  },
  {
    src: "/images/phoneScreenshots/8.jpg",
    alt: "Settings screen with App Theme, Installer settings, Profiles, and Security & Lock",
    label: "Settings & Profiles",
    width: 720,
    height: 1544,
  },
];

const tvScreenshots: GalleryItem[] = [
  {
    src: "/images/tvScreenshots/1_wireless_receive.png",
    alt: "Android TV wireless receive screen with QR code and pairing code",
    label: "Wireless Receive & QR",
    width: 1920,
    height: 1080,
  },
  {
    src: "/images/tvScreenshots/2_local_apks.png",
    alt: "Android TV local APK browser with D-pad focus highlight",
    label: "Local APK Browser",
    width: 1920,
    height: 1080,
  },
  {
    src: "/images/tvScreenshots/3_install_details.png",
    alt: "Android TV package install details showing version, size, min SDK, and target SDK",
    label: "Install Details",
    width: 1920,
    height: 1080,
  },
  {
    src: "/images/tvScreenshots/4_app_manager.png",
    alt: "Android TV app manager with search, filters, and extract APK action",
    label: "TV App Manager",
    width: 1920,
    height: 1080,
  },
];

const wearScreenshots: GalleryItem[] = [
  {
    src: "/images/wearScreenshots/1.png",
    alt: "Wear OS APK Queue showing received smartwatch and phone packages",
    label: "APK Queue",
    width: 454,
    height: 454,
  },
  {
    src: "/images/wearScreenshots/2.png",
    alt: "Wear OS install screen for a watch app package",
    label: "Watch App Install",
    width: 454,
    height: 454,
  },
  {
    src: "/images/wearScreenshots/3.png",
    alt: "Wear OS warning badge for phone-only APK packages",
    label: "Compatibility Warning",
    width: 454,
    height: 454,
  },
  {
    src: "/images/wearScreenshots/4.png",
    alt: "Wear OS empty queue state with phone transfer prompt",
    label: "Ready to Receive",
    width: 454,
    height: 454,
  },
];

const comparison = [
  { feature: "Split APK (.apks, .apkm, .apk.1)", universal: true, system: false, others: true },
  { feature: "XAPK with Auto Game OBB", universal: true, system: false, others: "limited" },
  { feature: "Built-in APK Analyzer & 16 KB Check", universal: true, system: false, others: false },
  { feature: "AppShield 650 MB & Exodus Tracker Scan", universal: true, system: false, others: false },
  { feature: "1-Tap APK Extractor (No All-Files Access)", universal: true, system: false, others: false },
  { feature: "Quick Drop & 8× URL Downloader", universal: true, system: false, others: false },
  { feature: "Shizuku, Root, Dhizuku & Installer Profiles", universal: true, system: false, others: false },
  { feature: "100% Ad-Free Material 3 Expressive UI", universal: true, system: "standard", others: "ads" },
  { feature: "Android TV & Wear OS Companion", universal: true, system: false, others: false },
];

const featuredGuides = [
  {
    slug: "how-to-check-16kb-page-size-android-apk",
    tag: "APK Inspector",
    title: "Check 16 KB Page Size & Inspect APKs on Android 15+",
  },
  {
    slug: "how-to-extract-and-backup-apk-android-no-root",
    tag: "Backup & Manage",
    title: "Extract & Back Up APKs Without Root (No All-Files Access)",
  },
  {
    slug: "how-to-send-apk-quick-drop-and-8x-url-downloader",
    tag: "Transfer",
    title: "Quick Drop PIN, LAN Share & 8× URL Downloader",
  },
];

const reviews = [
  {
    author: "Yasir Arafat",
    quote:
      "One of the best apps for Android users who regularly install GitHub and third-party open-source, ad-free apps. Scan with VirusTotal and safely install for the ultimate Android experience.",
    label: "Google Play · 5★",
  },
  {
    author: "Epic Gamer",
    quote:
      "Literally one of the best apps and installers — I use this for sideloading apps cleanly without clutter.",
    label: "Google Play · 5★",
  },
  {
    author: "Mert Yıldız",
    quote: "It just works.",
    label: "Google Play · 5★",
  },
];

const SITE_URL = "https://universal-installer.pwhs.app";

async function getGitHubStars() {
  try {
    const res = await fetch(
      "https://api.github.com/repos/pass-with-high-score/universal-installer",
      {
        next: { revalidate: 3600 },
      }
    );
    const data = await res.json();
    return data.stargazers_count || "2,000+";
  } catch {
    return "2,000+";
  }
}

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Universal Installer",
      description:
        "100% ad-free Android APK, XAPK & Split APK installer with deep APK Analyzer, 16 KB page size checker, APK Extractor, AppShield 650 MB, and silent installs.",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#org` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "pass-with-high-score",
      url: "https://github.com/pass-with-high-score",
      logo: `${SITE_URL}/icon.png`,
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#app`,
      name: "Universal Installer",
      operatingSystem: "Android 7.0+, Wear OS, Android TV",
      applicationCategory: "UtilitiesApplication",
      applicationSubCategory: "Package Manager",
      description:
        "100% ad-free APK, XAPK & Split APK installer for Phone, Android TV, and Wear OS. Features a deep APK Analyzer & Inspector (AndroidManifest.xml viewer, 16 KB page size checker, Exodus trackers, v1–v4 certificate details), 1-tap MediaStore/SAF APK Extractor & Backup, App Debloater, AppShield 650 MB & VirusTotal security scanning, 8× multi-connection URL downloader, Quick Drop 6-digit PIN & Cloud Sync, Material 3 Expressive UI, and silent installs via Shizuku, Porter, Root or Dhizuku.",
      url: SITE_URL,
      image: `${SITE_URL}/images/featureGraphic.png`,
      downloadUrl:
        "https://play.google.com/store/apps/details?id=app.pwhs.universalinstaller",
      installUrl:
        "https://play.google.com/store/apps/details?id=app.pwhs.universalinstaller",
      softwareVersion: "2.3.1",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      author: { "@id": `${SITE_URL}/#org` },
      publisher: { "@id": `${SITE_URL}/#org` },
      featureList: [
        "Deep APK Analyzer & Inspector (AndroidManifest.xml viewer, v1–v4 certificates, tech stack & size breakdown)",
        "16 KB Page Size Checker for Android 15+ native .so ELF alignment",
        "AppShield 650 MB & VirusTotal security scanner (MD5/SHA-256, Exodus trackers, false-positive reporting)",
        "Install APK, .apk.1, APKS, XAPK, APKM & ZIP with auto game OBB placement",
        "1-tap APK Extractor & Backup via MediaStore/SAF (no All-Files Access)",
        "App Manager & App Debloater with APKMirror submission history",
        "8× Multi-Connection URL Downloader with Pause/Resume",
        "Quick Drop 6-digit PIN, Wi-Fi LAN Share & Cloud Sync",
        "Silent installs via Shizuku, Porter bridge, Root & Dhizuku with Android 15+ Stall Watchdog",
        "100% Ad-Free Material 3 Expressive UI with Warm Ivory light theme",
        "Native Android TV D-pad UI & Wear OS smartwatch companion",
      ],
      keywords:
        "APK installer, XAPK installer, split APK installer, APK analyzer, APK extractor, APK backup, APK inspector, 16 KB page size checker, AndroidManifest viewer, app debloater, AppShield, Quick Drop, Shizuku, Dhizuku, Porter, sideload Android, send APK to TV, Wear OS APK installer, ad-free APK installer",
    },
  ],
};

export default async function Home() {
  const stars = await getGitHubStars();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero — Warm Ivory with Layered v2.3.1 Phone Mockups */}
      <section className="relative overflow-hidden border-b border-[color:var(--border-subtle)]/70">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(55% 45% at 75% 20%, rgba(234,88,12,0.14), transparent 70%), radial-gradient(40% 35% at 15% 10%, rgba(13,148,136,0.08), transparent 70%)",
          }}
        />
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div className="flex flex-col items-start">
            <a
              href="https://github.com/pass-with-high-score/universal-installer/releases/latest"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-orange-300/60 bg-[color:var(--brand-soft)] px-3.5 py-1.5 text-xs font-semibold text-[color:var(--brand-dark)] transition-colors hover:border-[color:var(--brand)] dark:border-orange-500/30 dark:text-orange-300"
            >
              <span className="h-2 w-2 rounded-full bg-[color:var(--brand)]" />
              <span>v2.3.1 · GPL-3.0 Open Source · 100% Ad-Free</span>
              <ArrowRight
                size={13}
                aria-hidden
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>

            <h1 className="mt-6 text-[2.4rem] font-extrabold leading-[1.06] tracking-tight text-stone-900 sm:text-5xl lg:text-[3.5rem] dark:text-stone-50 font-display">
              Install, inspect &amp; manage
              <span className="mt-1 block text-[color:var(--brand)]">
                every Android package.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-stone-600 sm:text-lg sm:leading-8 dark:text-stone-300">
              Sideload APK, <code className="rounded bg-[color:var(--surface-high)] px-1.5 py-0.5 font-mono text-[0.9em]">.apk.1</code>, XAPK (auto OBB), and Split APKs. Run on-device 16 KB page checks &amp; Manifest inspection, extract clean backups, and install silently with Shizuku, Root, or Dhizuku.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <TrackedLink
                href="https://play.google.com/store/apps/details?id=app.pwhs.universalinstaller"
                eventName="click_download"
                eventParams={{ platform: "play_store", source: "hero" }}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-stone-900 px-7 text-sm font-bold text-white shadow-md transition-all hover:bg-black hover:scale-[1.02] active:scale-[0.98] sm:w-auto dark:bg-stone-50 dark:text-stone-950 dark:hover:bg-white"
              >
                <FaGooglePlay size={16} aria-hidden />
                Get on Google Play
              </TrackedLink>
              <TrackedLink
                href="https://github.com/pass-with-high-score/universal-installer/releases/latest"
                eventName="click_download"
                eventParams={{ platform: "github", source: "hero" }}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[color:var(--brand)] px-6 text-sm font-bold text-white shadow-md transition-all hover:bg-[color:var(--brand-dark)] hover:scale-[1.02] active:scale-[0.98] sm:w-auto"
              >
                <Github size={17} aria-hidden />
                GitHub APK &amp; TV
              </TrackedLink>
            </div>

            <Link
              href="/tools/apk-analyzer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-stone-600 transition-colors hover:text-[color:var(--brand)] dark:text-stone-400"
            >
              <ScanSearch size={15} aria-hidden />
              Try browser APK Analyzer (no upload)
              <ArrowRight size={14} aria-hidden />
            </Link>

            {/* Trust Stats Bar */}
            <div className="mt-8 grid w-full max-w-lg grid-cols-2 gap-4 rounded-2xl border border-[color:var(--border-subtle)] bg-[color:var(--surface)]/80 p-4 shadow-sm backdrop-blur-sm sm:grid-cols-4">
              <div>
                <div className="text-xl font-extrabold text-stone-900 font-display dark:text-stone-50">
                  350k+
                </div>
                <div className="text-xs text-stone-500 dark:text-stone-400">Downloads</div>
              </div>
              <div>
                <div className="flex items-center gap-1 text-xl font-extrabold text-stone-900 font-display dark:text-stone-50">
                  4.8
                  <Star size={14} className="fill-orange-500 text-orange-500" aria-hidden />
                </div>
                <div className="text-xs text-stone-500 dark:text-stone-400">650+ ratings</div>
              </div>
              <div>
                <div className="text-xl font-extrabold text-stone-900 font-display dark:text-stone-50">
                  {stars}
                </div>
                <div className="text-xs text-stone-500 dark:text-stone-40">GitHub Stars</div>
              </div>
              <div>
                <div className="text-xl font-extrabold text-teal-600 font-display dark:text-teal-400">
                  0 Ads
                </div>
                <div className="text-xs text-stone-500 dark:text-stone-400">Always clean</div>
              </div>
            </div>

            {/* Format Chips */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {["APK", ".apk.1", "APKS", "XAPK", "APKM", "OBB", "ZIP"].map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-[color:var(--border-subtle)] bg-[color:var(--surface)] px-3 py-1 text-xs font-semibold text-stone-600 dark:text-stone-300"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Layered Real v2.3.1 Phone Mockups */}
          <div className="relative mx-auto flex w-full max-w-[460px] items-center justify-center py-4 lg:py-0">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-gradient-to-tr from-[color:var(--brand)]/25 via-amber-400/15 to-teal-400/15 blur-3xl"
            />

            {/* Left peek frame */}
            <div className="hidden sm:block absolute left-0 top-10 w-[180px] -rotate-6 overflow-hidden rounded-[1.8rem] bg-stone-900 p-1.5 opacity-95 shadow-2xl ring-1 ring-black/15 transition-transform duration-500 hover:-rotate-3 dark:bg-stone-800 dark:ring-white/10">
              <Image
                src="/images/phoneScreenshots/5.jpg"
                alt="Universal Installer security flags and 16 KB page size ready check"
                width={720}
                height={1544}
                className="h-auto w-full rounded-[1.45rem]"
                priority
              />
            </div>

            {/* Right peek frame */}
            <div className="hidden sm:block absolute right-0 top-14 w-[180px] rotate-6 overflow-hidden rounded-[1.8rem] bg-stone-900 p-1.5 opacity-95 shadow-2xl ring-1 ring-black/15 transition-transform duration-500 hover:rotate-3 dark:bg-stone-800 dark:ring-white/10">
              <Image
                src="/images/phoneScreenshots/7.jpg"
                alt="Universal Installer decoded AndroidManifest.xml viewer"
                width={720}
                height={1544}
                className="h-auto w-full rounded-[1.45rem]"
                priority
              />
            </div>

            {/* Center primary device */}
            <div className="relative z-10 w-[245px] sm:w-[258px] overflow-hidden rounded-[2.2rem] bg-stone-950 p-2 shadow-[0_28px_70px_-15px_rgba(28,25,23,0.45)] ring-1 ring-white/15">
              <Image
                src="/images/phoneScreenshots/1.jpg"
                alt="Universal Installer v2.3.1 Warm Ivory home screen"
                width={720}
                height={1544}
                className="h-auto w-full rounded-[1.75rem]"
                priority
              />
            </div>

            {/* Floating highlight badges */}
            <div className="hidden sm:flex absolute -left-2 bottom-10 z-20 items-center gap-2 rounded-2xl border border-[color:var(--border-subtle)] bg-[color:var(--surface)]/95 px-3.5 py-2 shadow-lg backdrop-blur">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-teal-500/15 text-teal-600 dark:text-teal-400">
                <Check size={15} strokeWidth={3} aria-hidden />
              </span>
              <div className="leading-tight">
                <div className="text-xs font-bold text-stone-900 dark:text-stone-50">
                  16 KB Page Ready
                </div>
                <div className="text-[10px] text-stone-500 dark:text-stone-400">
                  Android 15 &amp; 16 check
                </div>
              </div>
            </div>

            <div className="hidden sm:flex absolute -right-2 bottom-20 z-20 items-center gap-2 rounded-2xl border border-[color:var(--border-subtle)] bg-[color:var(--surface)]/95 px-3.5 py-2 shadow-lg backdrop-blur">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[color:var(--brand-soft)] text-[color:var(--brand)]">
                <ShieldCheck size={15} aria-hidden />
              </span>
              <div className="leading-tight">
                <div className="text-xs font-bold text-stone-900 dark:text-stone-50">
                  AppShield 650 MB
                </div>
                <div className="text-[10px] text-stone-500 dark:text-stone-400">
                  MD5 &amp; SHA-256 · 0 Ads
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Feature Highlights */}
      <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[color:var(--brand)]">
            What&apos;s inside v2.3.1
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-50 font-display">
            Everything you need to install, inspect &amp; manage apps.
          </h2>
          <p className="mt-3 text-base text-stone-600 dark:text-stone-400">
            Designed to replace clunky installers, bloated extractors, and separate inspection tools with one fast, ad-free toolkit.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Card 1: Deep APK Inspector (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-[color:var(--border-subtle)] bg-[color:var(--surface)] p-7 shadow-sm transition-all hover:border-orange-300 dark:hover:border-orange-500/40">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:var(--brand-soft)] text-[color:var(--brand)]">
                <ScanSearch size={22} aria-hidden />
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-stone-900 sm:text-2xl font-display dark:text-stone-50">
                Deep APK Inspector &amp; 16 KB Page Size Checker
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-stone-600 sm:text-base dark:text-stone-300">
                Inspect any package or installed app before you trust it. Read, search, copy, and save decoded <code className="rounded bg-[color:var(--surface-high)] px-1.5 py-0.5 font-mono text-xs">AndroidManifest.xml</code> files, verify 64-bit <code className="rounded bg-[color:var(--surface-high)] px-1.5 py-0.5 font-mono text-xs">.so</code> ELF alignment for Android 15/16, audit Exodus trackers, and inspect v1–v4 signing certificates.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["16 KB Ready", "AndroidManifest.xml", "v1–v4 Certs", "Exodus Trackers", "Size Breakdown"].map(
                  (chip) => (
                    <span
                      key={chip}
                      className="rounded-full bg-[color:var(--surface-soft)] px-3 py-1 text-xs font-semibold text-stone-700 dark:text-stone-200"
                    >
                      {chip}
                    </span>
                  )
                )}
              </div>
            </div>
            <Link
              href="/guide#inspector"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--brand)] hover:underline"
            >
              Read Inspector guide
              <ArrowRight size={15} aria-hidden />
            </Link>
          </div>

          {/* Card 2: Split APKs & Auto OBB (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-[color:var(--border-subtle)] bg-gradient-to-br from-[color:var(--brand-soft)]/70 to-[color:var(--surface)] p-7 shadow-sm dark:from-[#2d1609]/60">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:var(--brand)] text-white">
                <Layers size={22} aria-hidden />
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-stone-900 font-display dark:text-stone-50">
                Split APKs, .apk.1 &amp; Auto Game OBB
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-stone-600 dark:text-stone-300">
                Seamless handling for standard APKs, browser-renamed <code className="rounded bg-[color:var(--surface)]/80 px-1 py-0.5 font-mono text-xs">.apk.1</code>, <code className="rounded bg-[color:var(--surface)]/80 px-1 py-0.5 font-mono text-xs">octet-stream</code> shares, APKS, XAPK, APKM, and ZIP archives — with manual split merging, newer-SDK fallback parsing, and automatic <code className="rounded bg-[color:var(--surface)]/80 px-1 py-0.5 font-mono text-xs">Android/obb</code> placement.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {["APK", ".apk.1", "APKS", "XAPK + OBB", "APKM"].map((fmt) => (
                <span
                  key={fmt}
                  className="rounded-lg border border-orange-300/60 bg-[color:var(--surface)] px-2.5 py-1 font-mono text-[11px] font-bold text-[color:var(--brand-dark)] dark:border-orange-500/30 dark:text-orange-300"
                >
                  {fmt}
                </span>
              ))}
            </div>
          </div>

          {/* Card 3: AppShield 650 MB & VirusTotal (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-[color:var(--border-subtle)] bg-[color:var(--surface)] p-7 shadow-sm transition-all hover:border-teal-400/60">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-500/15 text-teal-600 dark:text-teal-400">
                <ShieldCheck size={22} aria-hidden />
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-stone-900 font-display dark:text-stone-50">
                AppShield 650 MB &amp; VirusTotal Security
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-stone-600 dark:text-stone-300">
                Instant MD5 &amp; SHA-256 hash lookups plus deep bundle scanning up to 650 MB with a 0–100 safety score, corrupted APK pre-checks, transparent false-positive reporting, and optional BYO VirusTotal API key.
              </p>
            </div>
            <Link
              href="/guide#virustotal"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400"
            >
              How scanning works
              <ArrowRight size={15} aria-hidden />
            </Link>
          </div>

          {/* Card 4: Privileged Silent Installs (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-[color:var(--border-subtle)] bg-stone-900 p-7 text-stone-100 shadow-md dark:border-stone-800 dark:bg-[#161412]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500/20 text-orange-400">
                  <Zap size={22} aria-hidden />
                </div>
                <span className="rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-300">
                  Shizuku · Porter · Root · Dhizuku
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-white sm:text-2xl font-display">
                Silent installs &amp; Android 15+ resilience
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-stone-300 sm:text-base">
                Skip repetitive prompts and unlock mode-specific shell flags. Save per-app presets into <strong>Installer Profiles</strong> for one-tap updates, while the built-in <strong>Stall Watchdog</strong> keeps long Android 15+ installs moving.
              </p>
              <div className="mt-5 grid gap-2 text-xs text-stone-300 sm:grid-cols-2">
                {[
                  "Installer source spoofing (-i)",
                  "Allow version downgrades",
                  "Bypass low target SDK (Android 14+)",
                  "Auto-grant runtime permissions",
                  "Work, Clone & multi-user targets",
                  "Android 15+ FGS timeout handling",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <Check size={14} className="shrink-0 text-orange-400" aria-hidden />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 5: APK Extractor & Debloater (6 cols) */}
          <div className="lg:col-span-6 rounded-3xl border border-[color:var(--border-subtle)] bg-[color:var(--surface)] p-7 shadow-sm transition-all hover:border-orange-300 dark:hover:border-orange-500/40">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:var(--surface-soft)] text-stone-800 dark:text-stone-100">
              <Archive size={22} aria-hidden />
            </div>
            <h3 className="mt-5 text-xl font-bold tracking-tight text-stone-900 font-display dark:text-stone-50">
              1-Tap APK Extractor, Backup &amp; Debloater
            </h3>
            <p className="mt-2.5 text-sm leading-6 text-stone-600 dark:text-stone-300">
              Back up installed apps and split bundles straight to <code className="rounded bg-[color:var(--surface-high)] px-1 py-0.5 font-mono text-xs">Downloads</code> via MediaStore &amp; SAF — zero All-Files Access needed. Filter user/system apps cleanly, batch uninstall, export debloat lists, and submit eligible local backups to APKMirror with duplicate-check history.
            </p>
          </div>

          {/* Card 6: Quick Drop & 8x URL Downloader (6 cols) */}
          <div className="lg:col-span-6 rounded-3xl border border-[color:var(--border-subtle)] bg-[color:var(--surface)] p-7 shadow-sm transition-all hover:border-orange-300 dark:hover:border-orange-500/40">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:var(--surface-soft)] text-stone-800 dark:text-stone-100">
              <Share2 size={22} aria-hidden />
            </div>
            <h3 className="mt-5 text-xl font-bold tracking-tight text-stone-900 font-display dark:text-stone-50">
              Quick Drop, Wi-Fi LAN Share &amp; 8× URL Downloader
            </h3>
            <p className="mt-2.5 text-sm leading-6 text-stone-600 dark:text-stone-300">
              Transfer packages wirelessly across Phone, Android TV, and Wear OS with an auto-expiring 6-digit PIN or local browser dashboard. Download direct links faster with dynamic 1×/2×/4×/8× multi-connection splitting, parallel queues, Pause/Resume, and optional 1-tap Cloud Sync.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Platform Showcase */}
      <section className="border-y border-[color:var(--border-subtle)] bg-[color:var(--surface-soft)]/55 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[color:var(--brand)]">
              Real App Screenshots
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-50 font-display">
              Built for Phone, Android TV &amp; Wear OS.
            </h2>
            <p className="mt-3 text-base text-stone-600 dark:text-stone-400">
              Warm Ivory Material 3 Expressive UI on phones, a 10-foot D-pad rail on TV, and a crisp AMOLED companion on Wear OS.
            </p>
          </div>

          <div className="mt-10">
            <ShowcaseGallery
              phone={phoneScreenshots}
              tv={tvScreenshots}
              wear={wearScreenshots}
            />
          </div>
        </div>
      </section>

      {/* Free Web Tools & Guides Spotlight */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Browser APK Analyzer Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[color:var(--border-subtle)] bg-gradient-to-br from-orange-50 via-[color:var(--surface)] to-amber-50 p-7 sm:p-8 shadow-sm dark:from-[#2d1609]/60 dark:via-[color:var(--surface)] dark:to-stone-900">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--brand)]/10 px-3 py-1 text-xs font-bold text-[color:var(--brand)]">
                <Lock size={12} aria-hidden />
                100% Client-Side · Zero Upload
              </span>
              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-stone-900 font-display dark:text-stone-50">
                Try APK Analyzer right in your browser
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-stone-600 sm:text-base dark:text-stone-300">
                Drop any <code className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-xs dark:bg-white/10">.apk</code> or split bundle to check package ID, minSdk/targetSdk, CPU ABIs, and permissions — parsed locally in JavaScript without leaving your device.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/tools/apk-analyzer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[color:var(--brand)] px-6 text-sm font-bold text-white shadow-sm transition-all hover:bg-[color:var(--brand-dark)] active:scale-95"
              >
                <ScanSearch size={16} aria-hidden />
                Open APK Analyzer
              </Link>
              <Link
                href="/errors"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[color:var(--border-subtle)] bg-[color:var(--surface)] px-5 text-sm font-semibold text-stone-800 transition-colors hover:border-stone-400 dark:text-stone-200"
              >
                <AlertTriangle size={15} aria-hidden />
                10 Install Error Fixes
              </Link>
            </div>
          </div>

          {/* Featured Guides Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[color:var(--border-subtle)] bg-[color:var(--surface)] p-7 sm:p-8 shadow-sm">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                <BookOpen size={14} aria-hidden />
                Featured Guides
              </span>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-stone-900 font-display dark:text-stone-50">
                Step-by-step sideloading playbooks
              </h3>
              <ul className="mt-4 divide-y divide-[color:var(--border-subtle)]">
                {featuredGuides.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/blog/${g.slug}`}
                      className="group flex items-center justify-between gap-3 py-3 text-sm"
                    >
                      <div className="min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-wide text-[color:var(--brand)]">
                          {g.tag}
                        </span>
                        <p className="truncate font-semibold text-stone-800 transition-colors group-hover:text-[color:var(--brand)] dark:text-stone-200">
                          {g.title}
                        </p>
                      </div>
                      <ArrowRight
                        size={16}
                        aria-hidden
                        className="shrink-0 text-stone-400 transition-transform group-hover:translate-x-1 group-hover:text-[color:var(--brand)]"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/blog"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[color:var(--brand)] hover:underline"
            >
              Browse all 12 guides
              <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl font-display dark:text-stone-50">
            Universal vs. System vs. Others
          </h2>
          <p className="mt-3 text-base text-stone-600 dark:text-stone-400">
            Why 350,000+ users pick Universal Installer over ad-heavy alternatives.
          </p>
        </div>
        <div className="mt-10 overflow-x-auto rounded-3xl border border-[color:var(--border-subtle)] bg-[color:var(--surface)] shadow-sm">
          <table className="w-full min-w-[540px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[color:var(--border-subtle)]">
                <th className="px-6 py-4 text-sm font-bold text-stone-700 dark:text-stone-200">
                  Capability
                </th>
                <th className="bg-[color:var(--brand-soft)]/60 px-6 py-4 text-center text-sm font-extrabold text-[color:var(--brand-dark)] dark:bg-orange-500/15 dark:text-orange-300">
                  Universal
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-stone-500">
                  System
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-stone-500">
                  Others
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[color:var(--border-subtle)]">
              {comparison.map((item) => (
                <tr
                  key={item.feature}
                  className="transition-colors hover:bg-[color:var(--surface-soft)]/50"
                >
                  <td className="px-6 py-3.5 text-sm font-medium text-stone-800 dark:text-stone-200">
                    {item.feature}
                  </td>
                  <td className="bg-[color:var(--brand-soft)]/35 px-6 py-3.5 text-center dark:bg-orange-500/10">
                    <Check
                      size={19}
                      className="mx-auto text-[color:var(--brand)]"
                      strokeWidth={2.75}
                      aria-label="Supported"
                    />
                  </td>
                  <td className="px-6 py-3.5 text-center text-stone-400">
                    {item.system === true ? (
                      <Check size={18} className="mx-auto text-teal-600" aria-label="Supported" />
                    ) : item.system === false ? (
                      <X size={18} className="mx-auto opacity-35" aria-label="Not supported" />
                    ) : (
                      <span className="rounded-full bg-[color:var(--surface-soft)] px-2.5 py-0.5 text-[11px] font-bold uppercase text-stone-500">
                        {item.system}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-3.5 text-center text-stone-400">
                    {item.others === true ? (
                      <Check size={18} className="mx-auto text-teal-600" aria-label="Supported" />
                    ) : item.others === false ? (
                      <X size={18} className="mx-auto opacity-35" aria-label="Not supported" />
                    ) : (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                          item.others === "ads"
                            ? "bg-red-500/10 text-red-600 dark:text-red-400"
                            : "bg-[color:var(--surface-soft)] text-stone-500"
                        }`}
                      >
                        {item.others}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Real Community Reviews */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[color:var(--brand)]">
              Community Proof
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl font-display dark:text-stone-50">
              Loved by Android power users
            </h2>
          </div>
          <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-600 dark:text-stone-300">
            <div className="flex text-orange-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-current" aria-hidden />
              ))}
            </div>
            <span>4.8 average across 650+ Play Store ratings</span>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <blockquote
              key={r.author}
              className="flex flex-col justify-between rounded-3xl border border-[color:var(--border-subtle)] bg-[color:var(--surface)] p-6 shadow-sm"
            >
              <div>
                <Quote size={20} className="text-[color:var(--brand)]/60" aria-hidden />
                <p className="mt-3 text-sm leading-6 text-stone-700 dark:text-stone-200">
                  &ldquo;{r.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-5 flex items-center justify-between border-t border-[color:var(--border-subtle)] pt-3 text-xs">
                <span className="font-bold text-stone-900 dark:text-stone-50">{r.author}</span>
                <span className="text-stone-500 dark:text-stone-400">{r.label}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Privacy & Open Source */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-8 rounded-3xl border border-[color:var(--border-subtle)] bg-[color:var(--surface)] p-7 shadow-sm sm:p-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/10 px-3 py-1 text-xs font-bold text-teal-700 dark:text-teal-400">
              <ShieldCheck size={13} aria-hidden />
              Open Source · GPL-3.0
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl font-display dark:text-stone-50">
              Privacy you can actually verify
            </h2>
            <p className="mt-3 text-sm leading-6 text-stone-600 sm:text-base dark:text-stone-300">
              No ads, no forced accounts, and never a record of what you install. The Play build reports anonymous statistics and crashes; the GitHub and F-Droid builds ship with zero analytics or crash reporting.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/privacy"
                className="inline-flex h-10 items-center rounded-full bg-stone-900 px-5 text-sm font-semibold text-white hover:bg-black dark:bg-stone-50 dark:text-stone-950"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="inline-flex h-10 items-center rounded-full border border-[color:var(--border-subtle)] bg-[color:var(--surface-soft)] px-5 text-sm font-semibold text-stone-800 hover:border-stone-400 dark:text-stone-200"
              >
                Terms of Service
              </Link>
            </div>
          </div>

          <ul className="grid gap-2.5">
            {[
              "No internet required for core install & inspection tools",
              "MD5/SHA-256 & AppShield 650 MB scans (+ optional BYO VirusTotal key)",
              "MediaStore & SAF backups — zero All-Files Access required",
              "100% ad-free core experience; installed package names never logged",
              "GitHub & F-Droid builds ship with zero analytics or crash reporting",
            ].map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 rounded-2xl bg-[color:var(--surface-soft)] px-4 py-3 text-sm text-stone-700 dark:text-stone-200"
              >
                <Check
                  size={16}
                  aria-hidden
                  className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400"
                />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Download Hub */}
      <section id="download" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16">
        <div className="relative overflow-hidden rounded-3xl border-2 border-[color:var(--brand)] bg-[color:var(--surface)] p-7 shadow-xl sm:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[color:var(--brand)]/15 blur-3xl"
          />
          <div className="relative flex flex-col items-center text-center">
            <Image
              src="/images/icon.png"
              alt=""
              width={64}
              height={64}
              className="rounded-2xl shadow-md"
            />
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl font-display dark:text-stone-50">
              Ready to upgrade your installer?
            </h2>
            <p className="mt-3 max-w-xl text-base text-stone-600 dark:text-stone-300">
              Join 350,000+ Android users managing Phone, Tablet, Android TV, and Wear OS packages with zero ads.
            </p>

            <div className="mt-8 grid w-full max-w-2xl gap-3 sm:grid-cols-2">
              <TrackedLink
                href="https://play.google.com/store/apps/details?id=app.pwhs.universalinstaller"
                eventName="click_download"
                eventParams={{ platform: "play_store", source: "download_hub" }}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2.5 rounded-2xl bg-stone-900 px-6 text-base font-bold text-white shadow-sm transition-all hover:bg-black hover:scale-[1.01] active:scale-[0.99] dark:bg-stone-50 dark:text-stone-950"
              >
                <FaGooglePlay size={18} aria-hidden />
                Get it on Google Play
              </TrackedLink>
              <TrackedLink
                href="https://github.com/pass-with-high-score/universal-installer/releases/latest"
                eventName="click_download"
                eventParams={{ platform: "github", source: "download_hub" }}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2.5 rounded-2xl bg-[color:var(--brand)] px-6 text-base font-bold text-white shadow-sm transition-all hover:bg-[color:var(--brand-dark)] hover:scale-[1.01] active:scale-[0.99]"
              >
                <Github size={19} aria-hidden />
                GitHub (APK, TV &amp; Wear OS)
              </TrackedLink>
              <TrackedLink
                href="https://f-droid.org/packages/app.pwhs.universalinstaller"
                eventName="click_download"
                eventParams={{ platform: "fdroid", source: "download_hub" }}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[color:var(--border-subtle)] bg-[color:var(--surface-soft)] text-sm font-semibold text-stone-800 transition-colors hover:border-stone-400 dark:text-stone-200"
              >
                <SiFdroid size={16} className="text-[#3F6AA1]" aria-hidden />
                F-Droid
              </TrackedLink>
              <TrackedLink
                href="https://apt.izzysoft.de/fdroid/index/apk/app.pwhs.universalinstaller"
                eventName="click_download"
                eventParams={{ platform: "izzyondroid", source: "download_hub" }}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[color:var(--border-subtle)] bg-[color:var(--surface-soft)] text-sm font-semibold text-stone-800 transition-colors hover:border-stone-400 dark:text-stone-200"
              >
                <Download size={16} aria-hidden />
                IzzyOnDroid
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Sponsor & Telegram Community Bar */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="flex flex-col gap-5 rounded-3xl border border-pink-500/20 bg-gradient-to-r from-pink-50 via-[color:var(--surface)] to-orange-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 dark:from-pink-500/10 dark:via-[color:var(--surface)] dark:to-orange-500/10">
          <div className="max-w-xl">
            <h2 className="text-xl font-bold tracking-tight text-stone-900 font-display dark:text-stone-50">
              Free, open source, and community backed
            </h2>
            <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-300">
              Join our Telegram chat for help and beta updates, or sponsor development on GitHub.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://t.me/blockads_android_chat"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-5 text-sm font-semibold text-sky-700 transition-colors hover:bg-sky-500/20 dark:text-sky-300"
            >
              <Send size={15} aria-hidden />
              Telegram
            </a>
            <TrackedLink
              href="https://github.com/sponsors/pass-with-high-score"
              eventName="click_sponsor"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-pink-600 px-5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-pink-700 active:scale-95"
            >
              <Heart size={15} className="fill-current" aria-hidden />
              Sponsor
            </TrackedLink>
          </div>
        </div>
      </section>
    </>
  );
}
