import Image from "next/image";
import Link from "next/link";
import TrackedLink from "@/components/TrackedLink";
import {
  Github,
  Heart,
  ShieldCheck,
  Sparkles,
  Download,
  Share2,
  Star,
  Check,
  X,
  ScanSearch,
  Cpu,
  Layers,
  Zap,
  Archive,
  Trash2,
  Rocket,
  Cloud,
  MonitorSmartphone,
} from "lucide-react";
import { FaGooglePlay } from "react-icons/fa";
import { SiFdroid } from "react-icons/si";

const formats = [
  { name: "APK", desc: "Standard packages, .apk.1 browser downloads & octet-stream shares" },
  { name: "APKS", desc: "Split APK bundles with manual split merging & selector" },
  { name: "XAPK", desc: "Compressed game bundles with automatic Android/obb placement" },
  { name: "APKM", desc: "APKMirror bundles, ZIP archives & newer-SDK fallback parsing" },
];

const features = [
  {
    title: "Deep APK Analyzer & Inspector",
    desc: "Decoded AndroidManifest.xml viewer (search, copy, save .xml), v1–v4 certificate details, tech stack & DEX/native/resource size breakdown.",
    icon: <ScanSearch className="w-5 h-5" />,
  },
  {
    title: "16 KB Page Size Checker",
    desc: "Verify 64-bit native .so ELF alignment inside any package or installed app for modern Android 15 and Android 16 devices.",
    icon: <Cpu className="w-5 h-5" />,
  },
  {
    title: "AppShield 650 MB & VirusTotal",
    desc: "Fast MD5 & SHA-256 hash lookup, deep bundle scans up to 650 MB, 0–100 safety score, Exodus tracker scan, manifest flags & false-positive reporting.",
    icon: <ShieldCheck className="w-5 h-5" />,
  },
  {
    title: "Split APK & Auto Game OBB",
    desc: "Handles .apks, .xapk, .apkm, .apk.1, manual split merging, newer-SDK fallback parsing & automatic Android/obb placement.",
    icon: <Layers className="w-5 h-5" />,
  },
  {
    title: "Silent Installs & Mode Controls",
    desc: "System, Shizuku (+ Porter bridge), Root & Dhizuku with downgrade, low-SDK bypass, permission grants, custom source (-i) & Android 15+ Stall Watchdog.",
    icon: <Zap className="w-5 h-5" />,
  },
  {
    title: "APK Extractor & Clean Backups",
    desc: "1-tap APK backup & restore straight to Downloads via MediaStore/SAF — no All-Files Access permission required.",
    icon: <Archive className="w-5 h-5" />,
  },
  {
    title: "App Manager & Debloater",
    desc: "Filter user/system apps, batch uninstall, export debloat lists & submit eligible local backups to APKMirror with duplicate-check history.",
    icon: <Trash2 className="w-5 h-5" />,
  },
  {
    title: "8× Multi-Connection Downloader",
    desc: "Paste any APK or XAPK URL for dynamic multi-threaded downloads (1×/2×/4×/8×), parallel queues & Pause/Resume.",
    icon: <Rocket className="w-5 h-5" />,
  },
  {
    title: "Quick Drop & Wi-Fi LAN Share",
    desc: "Share packages wirelessly between Phone, Android TV & Wear OS via 6-digit PIN or local browser dashboard.",
    icon: <Share2 className="w-5 h-5" />,
  },
  {
    title: "Cloud Sync & Installer Profiles",
    desc: "1-tap Email OTP sync across devices and reusable per-app installer profiles for your favorite flags and sources.",
    icon: <Cloud className="w-5 h-5" />,
  },
  {
    title: "Material 3 Expressive UI",
    desc: "Fluid spring animations, ShortNavigationBar, Warm Ivory light theme & a 100% ad-free core experience.",
    icon: <Sparkles className="w-5 h-5" />,
  },
  {
    title: "Phone, Android TV & Wear OS",
    desc: "Native D-pad TV UI, Wear OS smartwatch companion & targeted multi-user profile installs (Work, Clone, all users).",
    icon: <MonitorSmartphone className="w-5 h-5" />,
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

const shizuku = [
  "Silent installs without user prompts (Shizuku, Porter bridge, Root & Dhizuku)",
  "Mode-specific advanced controls & shell flags",
  "Installer source spoofing (-i: Play Store, F-Droid, etc.)",
  "Replace existing packages & allow version downgrades",
  "Bypass low target SDK restrictions on Android 14+",
  "Auto-grant all requested runtime permissions",
  "Target specific user profiles (Work, Clone, all users)",
  "Android 15+ Stall Watchdog & FGS timeout resilience",
];

const screenshots = [
  { src: "/images/phoneScreenshots/1.jpg", alt: "Universal Installer v2.3.1 Install Package screen with Warm Ivory Material 3 Expressive UI", label: "Install Package" },
  { src: "/images/phoneScreenshots/2.jpg", alt: "Manage apps tab showing user, system, disabled, and blocked filters", label: "Manage Apps" },
  { src: "/images/phoneScreenshots/3.jpg", alt: "App action sheet with Extract, APK Inspector, AppShield, QuickDrop, Send to TV, and APKMirror", label: "App Actions" },
  { src: "/images/phoneScreenshots/4.jpg", alt: "APK Inspector overview showing 16 KB Ready badge, APK size breakdown, and SDK levels", label: "APK Inspector" },
  { src: "/images/phoneScreenshots/5.jpg", alt: "Security tab with AppShield scan, manifest security flags, 16 KB page size check, and Exodus trackers", label: "Security & 16 KB Check" },
  { src: "/images/phoneScreenshots/6.jpg", alt: "Signature tab with v2/v3 signing schemes and SHA-256, SHA-1, and MD5 certificate fingerprints", label: "Signing Certificate" },
  { src: "/images/phoneScreenshots/7.jpg", alt: "Decoded AndroidManifest.xml viewer with search, wrap, copy, and save controls", label: "Manifest Viewer" },
  { src: "/images/phoneScreenshots/8.jpg", alt: "Settings screen with App Theme, Installer settings, Profiles, and Security & Lock", label: "Settings & Profiles" },
];

const tvScreenshots = [
  { src: "/images/tvScreenshots/1_wireless_receive.png", alt: "Android TV wireless receive screen with QR code and pairing code", label: "Wireless Receive & QR" },
  { src: "/images/tvScreenshots/2_local_apks.png", alt: "Android TV local APK browser with D-pad focus highlight", label: "Local APK Browser" },
  { src: "/images/tvScreenshots/3_install_details.png", alt: "Android TV package install details showing version, size, min SDK, and target SDK", label: "Install Details" },
  { src: "/images/tvScreenshots/4_app_manager.png", alt: "Android TV app manager with search, filters, and extract APK action", label: "TV App Manager" },
];

const wearScreenshots = [
  { src: "/images/wearScreenshots/1.png", alt: "Wear OS APK Queue showing received smartwatch and phone packages", label: "APK Queue" },
  { src: "/images/wearScreenshots/2.png", alt: "Wear OS install screen for a watch app package", label: "Watch App Install" },
  { src: "/images/wearScreenshots/3.png", alt: "Wear OS warning badge for phone-only APK packages", label: "Compatibility Warning" },
  { src: "/images/wearScreenshots/4.png", alt: "Wear OS empty queue state with phone transfer prompt", label: "Ready to Receive" },
];

const SITE_URL = "https://universal-installer.pwhs.app";

async function getGitHubStars() {
  try {
    const res = await fetch("https://api.github.com/repos/pass-with-high-score/universal-installer", {
      next: { revalidate: 3600 },
    });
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
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-70"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 0%, rgba(234,88,12,0.18), transparent 70%), radial-gradient(40% 40% at 80% 20%, rgba(59,130,246,0.12), transparent 70%)",
          }}
        />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-12 pb-16 sm:px-6 sm:pt-24 sm:pb-28 md:grid-cols-2 md:items-center">
          <div className="flex flex-col items-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--brand)]/30 bg-[color:var(--brand-soft)] px-3 py-1 text-xs font-medium text-[color:var(--brand-dark)] dark:text-orange-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--brand)]" />
              v2.3 · Phone · Android TV · Wear OS · 100% Ad-Free
            </span>
            <h1 className="mt-5 text-[2.5rem] font-semibold leading-[1.1] tracking-tight text-zinc-900 sm:text-5xl md:text-6xl dark:text-white font-display">
              The <span className="text-[color:var(--brand)]">ad-free</span>
              <br className="hidden sm:inline" /> APK, XAPK &amp; Split installer.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8 dark:text-zinc-300">
              Sideload APK, XAPK, and Split APK bundles with automatic OBB support, inspect packages with a deep APK Analyzer &amp; 16 KB checker, extract 1-tap backups, and install silently via Shizuku, Root, or Dhizuku across Phone, Android TV, and Wear OS.
            </p>

            {/* Stats Row */}
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-zinc-900 dark:text-white">350k+</span>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">Downloads</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="text-2xl font-bold text-zinc-900 dark:text-white">4.8</span>
                  <div className="flex text-orange-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-current" />
                    ))}
                  </div>
                </div>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">Play Store Rating (650+)</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-zinc-900 dark:text-white">{stars}</span>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">GitHub Stars</span>
              </div>
            </div>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <TrackedLink
                href="#download"
                eventName="click_get_installer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[color:var(--brand)] px-8 text-base font-medium text-white shadow-sm transition-all hover:bg-[color:var(--brand-dark)] hover:scale-105 active:scale-95 sm:w-auto"
              >
                <Download size={18} aria-hidden />
                Get Universal Installer
              </TrackedLink>
              <TrackedLink
                href="https://github.com/pass-with-high-score/universal-installer"
                eventName="click_source_code"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-6 text-base font-medium text-zinc-900 hover:border-black/20 transition-all hover:scale-105 active:scale-95 sm:w-auto dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-white/25"
              >
                <Github size={18} aria-hidden />
                Source Code
              </TrackedLink>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {["APK", ".apk.1", "APKS", "XAPK", "APKM", "OBB", "ZIP"].map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-[color:var(--brand)]/20 via-transparent to-[color:var(--accent)]/20 blur-2xl" />
            <div className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-xl dark:border-white/10 dark:bg-zinc-900">
              <Image
                src="/images/featureGraphic.png"
                alt="Universal Installer feature graphic"
                width={1024}
                height={500}
                className="h-auto w-full"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Download */}
      <section id="download" className="mx-auto max-w-6xl px-4 py-12 scroll-mt-20 sm:px-6 sm:py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display">Get Universal Installer</h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">Available across all your Android devices — Phone, Tablet, Wear OS &amp; TV.</p>
        </div>
        <div className="mx-auto max-w-2xl">
          <div className="flex flex-col rounded-3xl border-2 border-[color:var(--brand)] bg-white p-8 dark:bg-zinc-950 shadow-xl relative overflow-hidden group sm:p-10">
            <div className="absolute top-0 right-0 bg-[color:var(--brand)] text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-widest">All Platforms</div>
            <h3 className="text-2xl font-bold sm:text-3xl font-display">Phone, Tablet, Wear OS &amp; TV</h3>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">One unified installer tailored for touchscreens, smartwatches, and big TV screens.</p>
            <div className="mt-6 flex-1">
              <ul className="grid gap-3 sm:grid-cols-2">
                <li className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <Check size={18} className="text-green-500 shrink-0" /> Phone, Tablet &amp; Wear OS on Google Play
                </li>
                <li className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <Check size={18} className="text-green-500 shrink-0" /> Android TV &amp; D-Pad navigation
                </li>
                <li className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <Check size={18} className="text-green-500 shrink-0" /> Shizuku, Porter, Root &amp; Dhizuku
                </li>
                <li className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <Check size={18} className="text-green-500 shrink-0" /> APK Analyzer, 16 KB Checker &amp; Manifest Viewer
                </li>
                <li className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <Check size={18} className="text-green-500 shrink-0" /> AppShield 650 MB &amp; VirusTotal Security
                </li>
                <li className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <Check size={18} className="text-green-500 shrink-0" /> 1-Tap APK Extractor (No All-Files Access)
                </li>
                <li className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300 sm:col-span-2">
                  <Check size={18} className="text-green-500 shrink-0" /> 100% Ad-Free · Material 3 Expressive UI
                </li>
              </ul>
            </div>
            <div className="mt-8 flex flex-col gap-3">
              <TrackedLink
                href="https://play.google.com/store/apps/details?id=app.pwhs.universalinstaller"
                eventName="click_download"
                eventParams={{ platform: "play_store", device: "android" }}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 text-white font-bold transition-all hover:bg-black hover:scale-[1.01] active:scale-[0.99] dark:bg-white dark:text-zinc-900 text-base"
              >
                <FaGooglePlay size={18} />
                Get it on Google Play
              </TrackedLink>
              <TrackedLink
                href="https://github.com/pass-with-high-score/universal-installer/releases/latest"
                eventName="click_download"
                eventParams={{ platform: "github", device: "android" }}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[color:var(--brand)] text-white font-bold transition-all hover:bg-[color:var(--brand-dark)] hover:scale-[1.01] active:scale-[0.99] text-base"
              >
                <Github size={18} />
                GitHub Releases (APK, TV &amp; Wear OS)
              </TrackedLink>
              <div className="grid grid-cols-2 gap-3">
                <TrackedLink
                  href="https://f-droid.org/packages/app.pwhs.universalinstaller"
                  eventName="click_download"
                  eventParams={{ platform: "fdroid", device: "android" }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 font-semibold text-sm transition-all hover:bg-zinc-50 dark:hover:bg-zinc-900"
                >
                  <SiFdroid size={16} className="text-[#3F6AA1]" />
                  F-Droid
                </TrackedLink>
                <TrackedLink
                  href="https://apt.izzysoft.de/fdroid/index/apk/app.pwhs.universalinstaller"
                  eventName="click_download"
                  eventParams={{ platform: "izzyondroid", device: "android" }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 font-semibold text-sm transition-all hover:bg-zinc-50 dark:hover:bg-zinc-900"
                >
                  <Download size={16} />
                  IzzyOnDroid
                </TrackedLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display">Universal vs. The Others</h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">Why power users choose Universal Installer.</p>
        </div>
        <div className="overflow-x-auto rounded-3xl border border-black/5 bg-white shadow-sm dark:border-white/10 dark:bg-zinc-950">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-black/5 dark:border-white/10">
                <th className="px-6 py-4 font-semibold">Features</th>
                <th className="px-6 py-4 font-semibold text-[color:var(--brand)]">Universal</th>
                <th className="px-6 py-4 font-semibold opacity-50">System</th>
                <th className="px-6 py-4 font-semibold opacity-50">Others</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 dark:divide-white/10">
              {comparison.map((item) => (
                <tr key={item.feature} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">{item.feature}</td>
                  <td className="px-6 py-4 text-[color:var(--brand)]">
                    {item.universal === true ? <Check size={20} /> : item.universal}
                  </td>
                  <td className="px-6 py-4 text-zinc-400">
                    {item.system === true ? <Check size={20} /> : item.system === false ? <X size={20} className="opacity-30" /> : <span className="text-xs uppercase font-bold">{item.system}</span>}
                  </td>
                  <td className="px-6 py-4 text-zinc-400">
                    {item.others === true ? <Check size={20} /> : item.others === false ? <X size={20} className="opacity-30" /> : <span className="text-xs uppercase font-bold">{item.others}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Supported formats */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl font-display">
          Supported formats
        </h2>
        <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">
          One installer for everything Android throws at you — including renamed downloads and newer-SDK bundles.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {formats.map((f) => (
            <div
              key={f.name}
              className="rounded-2xl border border-black/5 bg-white p-5 dark:border-white/10 dark:bg-white/5"
            >
              <div className="inline-flex items-center rounded-md bg-[color:var(--brand-soft)] px-2 py-1 text-xs font-semibold text-[color:var(--brand-dark)] dark:text-orange-300">
                {f.name}
              </div>
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl font-display">
          Everything you need to install, inspect &amp; manage apps
        </h2>
        <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">
          Refined in v2.3 with deep APK analysis, Android 15/16 readiness, clean backups, and zero ads.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-black/5 bg-white p-6 transition-all hover:border-[color:var(--brand)]/40 hover:shadow-md dark:border-white/10 dark:bg-white/5 group"
            >
              <div className="mb-4 text-[color:var(--brand)] transition-transform group-hover:scale-110">
                {f.icon}
              </div>
              <h3 className="text-base font-semibold text-zinc-900 dark:text-white">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Screenshots */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl font-display">
          Material 3 Expressive UI
        </h2>
        <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">
          Fluid transitions, ShortNavigationBar, Warm Ivory light theme, and a crisp Orange identity across Phone, Android TV, and Wear OS.
        </p>

        {/* Phone Screenshots */}
        <h3 className="mt-10 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Phone &amp; Tablet (v2.3.1)
        </h3>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {screenshots.map((s) => (
            <figure key={s.src} className="group flex flex-col gap-2">
              <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm dark:border-white/10 dark:bg-zinc-900">
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={720}
                  height={1544}
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="text-center text-xs font-medium text-zinc-600 dark:text-zinc-400">
                {s.label}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Android TV Screenshots */}
        <h3 className="mt-12 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Android TV (10-Foot D-Pad UI)
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {tvScreenshots.map((s) => (
            <figure key={s.src} className="group flex flex-col gap-2">
              <div className="overflow-hidden rounded-2xl border border-black/5 bg-zinc-950 shadow-sm dark:border-white/10">
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={1920}
                  height={1080}
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="text-center text-xs font-medium text-zinc-600 dark:text-zinc-400">
                {s.label}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Wear OS Screenshots */}
        <h3 className="mt-12 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Wear OS (Smartwatch Companion)
        </h3>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {wearScreenshots.map((s) => (
            <figure key={s.src} className="group flex flex-col items-center gap-2">
              <div className="w-full max-w-[220px] overflow-hidden rounded-3xl border border-black/10 bg-black shadow-sm dark:border-white/15">
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={454}
                  height={454}
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="text-center text-xs font-medium text-zinc-600 dark:text-zinc-400">
                {s.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Privileged mode */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="overflow-hidden rounded-3xl border border-black/5 bg-gradient-to-br from-[color:var(--brand-soft)] to-white p-6 sm:p-10 dark:border-white/10 dark:from-[#2a1407] dark:to-zinc-950 shadow-inner">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-[color:var(--brand-dark)] dark:bg-black/30 dark:text-orange-300">
                Shizuku · Root · Dhizuku · Porter
              </span>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl font-display">
                Privileged power
              </h2>
              <p className="mt-3 text-zinc-700 dark:text-zinc-300">
                Enable Shizuku (including Porter&apos;s Shizuku bridge), Root, or Dhizuku to unlock silent installs, installer spoofing, and mode-specific shell flags. Save your favorites into <strong>Installer Profiles</strong> for one-tap specialized installs.
              </p>
            </div>
            <ul className="grid flex-1 gap-2 sm:grid-cols-2">
              {shizuku.map((s) => (
                <li
                  key={s}
                  className="flex items-start gap-2 text-sm text-zinc-800 dark:text-zinc-200"
                >
                  <span
                    aria-hidden
                    className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-[color:var(--brand)]"
                  />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl font-display">
              Privacy you can actually verify
            </h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-300">
              No ads, no forced accounts, and never a record of what you install. The Play build reports anonymous install statistics and crashes; the GitHub and F-Droid builds ship without analytics or crash reporting. Universal Installer is GPL-3.0 open source, so none of this has to be taken on trust.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/privacy"
                className="inline-flex h-11 items-center rounded-full bg-zinc-900 px-5 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Read Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="inline-flex h-11 items-center rounded-full border border-black/10 bg-white px-5 text-sm font-medium text-zinc-900 hover:border-black/20 dark:border-white/15 dark:bg-white/5 dark:text-white"
              >
                Terms of Service
              </Link>
            </div>
          </div>
          <ul className="grid gap-3">
            {[
              "No internet required for core install & inspection functionality",
              "Fast MD5/SHA-256 & AppShield 650 MB scans (plus optional BYO VirusTotal API key)",
              "MediaStore & SAF backups — zero All-Files Access required",
              "100% ad-free core experience; installed package names are never logged",
              "GitHub & F-Droid builds ship without any analytics or crash reporting",
              "Fully GPL-3.0 open source — inspect every line yourself",
            ].map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 rounded-2xl border border-black/5 bg-white p-4 text-sm text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
              >
                <span
                  aria-hidden
                  className="mt-1 inline-block h-2 w-2 flex-none rounded-full bg-[color:var(--brand)]"
                />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Sponsor */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="relative overflow-hidden rounded-3xl border border-pink-500/20 bg-gradient-to-br from-pink-50 via-white to-orange-50 p-6 sm:p-10 dark:border-pink-400/20 dark:from-pink-500/10 dark:via-zinc-950 dark:to-orange-500/10 shadow-lg">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-pink-400/20 blur-3xl"
          />
          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-500/30 bg-white/70 px-3 py-1 text-xs font-medium text-pink-700 dark:bg-black/30 dark:text-pink-300">
                <Heart size={12} aria-hidden className="fill-current" />
                Support development
              </span>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl font-display">
                Sponsor development
              </h2>
              <p className="mt-3 text-zinc-700 dark:text-zinc-300">
                Universal Installer is free and open source. If it saves you time,
                consider sponsoring the project on GitHub — every contribution helps.
              </p>
            </div>
            <TrackedLink
              href="https://github.com/sponsors/pass-with-high-score"
              eventName="click_sponsor"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full flex-none items-center justify-center gap-2 rounded-full bg-pink-600 px-6 text-base font-medium text-white shadow-sm transition-all hover:bg-pink-700 hover:scale-105 active:scale-95 sm:w-auto"
            >
              <Heart size={18} aria-hidden className="fill-current" />
              Become a sponsor
            </TrackedLink>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="flex flex-col items-center gap-5 rounded-3xl border border-black/5 bg-white p-6 text-center shadow-lg sm:p-10 dark:border-white/10 dark:bg-white/5">
          <Image
            src="/images/icon.png"
            alt=""
            width={56}
            height={56}
            className="rounded-2xl shadow-sm"
          />
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl font-display">
            The ultimate ad-free package installer.
          </h2>
          <p className="max-w-xl text-zinc-600 dark:text-zinc-300">
            Join 350,000+ users managing their Android apps with power and style.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <TrackedLink
              href="https://play.google.com/store/apps/details?id=app.pwhs.universalinstaller"
              eventName="click_download_cta"
              eventParams={{ platform: "play_store" }}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-zinc-900 px-10 text-base font-bold text-white hover:bg-black dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100 transition-all hover:scale-105 active:scale-95"
            >
              <FaGooglePlay size={20} aria-hidden />
              Google Play
            </TrackedLink>
            <TrackedLink
              href="https://github.com/pass-with-high-score/universal-installer"
              eventName="click_download_cta"
              eventParams={{ platform: "github" }}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-black/10 bg-white px-10 text-base font-bold text-zinc-900 hover:border-black/20 dark:border-white/15 dark:bg-white/5 dark:text-white transition-all hover:scale-105 active:scale-95"
            >
              <Github size={20} aria-hidden />
              GitHub
            </TrackedLink>
          </div>
        </div>
      </section>
    </>
  );
}
