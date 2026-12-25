import type { Metadata } from "next";
import Link from "next/link";
import {
  Smartphone,
  Zap,
  Terminal,
  Package,
  User,
  ShieldCheck,
  Tv,
  LifeBuoy,
  Rocket,
  ScanSearch,
  Archive,
  Share2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Guide",
  description:
    "How to use Universal Installer v2.3: install modes (Shizuku, Porter, Root, Dhizuku), supported formats, APK Inspector & 16 KB page size checker, APK Extractor, Quick Drop, 8× URL downloader, AppShield 650 MB & VirusTotal scanning, Android TV & Wear OS, and troubleshooting.",
  keywords: [
    "Universal Installer guide",
    "how to use Universal Installer",
    "Shizuku install APK",
    "Dhizuku install APK",
    "Porter Shizuku bridge",
    "silent install Android no root",
    "install split APK Android",
    "APKS XAPK APKM installer",
    "APK Inspector",
    "16 KB page size checker",
    "AndroidManifest.xml viewer",
    "APK Extractor backup",
    "Quick Drop share APK",
    "8x URL APK downloader",
    "AppShield 650 MB scan",
    "allow downgrade Android",
    "Wear OS APK installer",
    "Wear OS package installer",
    "Android TV APK installer",
  ],
  alternates: { canonical: "/guide" },
  openGraph: {
    title: "Universal Installer guide",
    description:
      "Install modes, formats, APK Inspector, 16 KB checker, backups, Quick Drop, AppShield & troubleshooting.",
    url: "/guide",
    type: "article",
    images: ["/images/featureGraphic.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Universal Installer guide",
    description:
      "Install modes, formats, APK Inspector, 16 KB checker, backups, Quick Drop, AppShield & troubleshooting.",
    images: ["/images/featureGraphic.png"],
  },
  robots: { index: true, follow: true },
};

const sections = [
  { id: "what", label: "What it is", icon: Package },
  { id: "start", label: "Quick start", icon: Rocket },
  { id: "modes", label: "Install modes", icon: Smartphone },
  { id: "formats", label: "Supported formats", icon: Package },
  { id: "inspector", label: "APK Inspector", icon: ScanSearch },
  { id: "backup", label: "Extractor & Debloater", icon: Archive },
  { id: "transfer", label: "Quick Drop & URL DL", icon: Share2 },
  { id: "options", label: "Install options", icon: Terminal },
  { id: "profiles", label: "Installer profiles", icon: User },
  { id: "virustotal", label: "AppShield & VirusTotal", icon: ShieldCheck },
  { id: "tv", label: "Android TV & Wear OS", icon: Tv },
  { id: "troubleshooting", label: "Troubleshooting", icon: LifeBuoy },
];

const options = [
  {
    name: "Replace existing",
    on: "On by default",
    desc: "Lets an install overwrite an app that is already there — a normal update. With it off, updating fails with a package-conflict error.",
  },
  {
    name: "Allow downgrade",
    on: "Off by default",
    desc: "Required to install an older version over a newer one. Replace existing does not cover this; they are separate rules in Android.",
  },
  {
    name: "Grant all permissions",
    on: "Off by default",
    desc: "Grants every runtime permission the app declares, at install time, so it never prompts you.",
  },
  {
    name: "Allow test packages",
    on: "Off by default",
    desc: "Accepts APKs built as debug/test packages, which Android otherwise refuses.",
  },
  {
    name: "Bypass low target SDK block",
    on: "Off by default",
    desc: "Android 14 and later refuse apps that target very old SDK versions. This skips that check. Only available on Android 14+.",
  },
  {
    name: "Install for all users",
    on: "Off by default",
    desc: "Installs into every user profile on the device rather than only the current one.",
  },
  {
    name: "Change installation source",
    on: "Off by default",
    desc: "Records a different app as the installer — useful when an app checks where it came from. See the troubleshooting note on its limits.",
  },
];

const faqs = [
  {
    q: "“A conflicting version is already installed” — but Replace existing is on",
    a: "Three different problems produce a similar error. If you are installing an older version, you need Allow downgrade, not Replace existing. If the installed app was signed with a different key, no option helps at all: Android will not accept the file as an update, so the old app has to be uninstalled first and its data is lost. Universal Installer detects the signature case before you commit and offers to uninstall the old copy for you.",
  },
  {
    q: "Installs keep failing on my Xiaomi / Redmi / POCO device",
    a: "MIUI and HyperOS have a setting called MIUI optimization that blocks third-party installs without explaining why. Turn it off in Developer options, install, then turn it back on. While it is off the system theme may look wrong — restarting the phone fixes that. The app now points this out in the error itself on Xiaomi hardware.",
  },
  {
    q: "“Delete APK after installation” did not delete anything",
    a: "It works for files you pick from inside the app. When you open an APK from a file manager, that app usually shares it in a way that grants no permission to delete it, and there is no supported way around that. You will get a message saying so rather than silence. Deleting it from the file manager is the way to clean up.",
  },
  {
    q: "I changed the installation source but the app still shows Universal Installer",
    a: "That setting needs Shizuku or Root — Dhizuku cannot change it either. On the default Package Installer it is ignored, and Universal Installer genuinely is the installer at that point. Also note there are two separate fields: the installer an app is recorded under can be changed, but the app that started the install cannot. And it will not make the Play Store treat an app as installed from Play — Play verifies that on its own servers.",
  },
  {
    q: "Do I need root?",
    a: "No. The default mode works on any device with no setup. Shizuku, Root and Dhizuku only add silent installs and the extra options above. Of the three, Dhizuku is the only one that needs neither root nor ADB — but it has to be device owner, which means setting it up on a device with no accounts signed in.",
  },
];

export default function GuidePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-70"
          style={{
            background:
              "radial-gradient(50% 40% at 50% 0%, rgba(234,88,12,0.18), transparent 70%), radial-gradient(40% 40% at 80% 20%, rgba(59,130,246,0.12), transparent 70%)",
          }}
        />
        <div className="mx-auto max-w-3xl px-4 pt-12 pb-8 text-center sm:px-6 sm:pt-20 sm:pb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
            <LifeBuoy size={14} aria-hidden />
            User guide
          </span>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl font-display">
            How to use Universal Installer
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-zinc-600 dark:text-zinc-300">
            Everything from your first install to the options most people never
            need — plus straight answers for the errors that come up most.
          </p>
        </div>
      </section>

      {/* Section jumps for phones, where the sidebar is hidden. Scrolls sideways rather than
          wrapping to three rows and eating the screen. */}
      <nav className="sticky top-14 z-20 border-y border-black/5 bg-white/85 backdrop-blur lg:hidden dark:border-white/10 dark:bg-black/70">
        <ul className="mx-auto flex max-w-6xl gap-1.5 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden">
          {sections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/5 bg-white px-3 py-1.5 text-xs font-medium whitespace-nowrap text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
              >
                <s.icon size={13} aria-hidden />
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto flex max-w-6xl gap-10 px-4 pt-8 pb-16 sm:px-6 sm:pb-20 lg:pt-0">
        {/* Sidebar — desktop */}
        <aside className="hidden w-56 shrink-0 lg:block">
          <nav className="sticky top-24">
            <p className="px-3 pb-2 text-xs font-semibold tracking-widest text-zinc-400 dark:text-zinc-500">
              ON THIS PAGE
            </p>
            <ul className="flex flex-col gap-0.5">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-black/5 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-white"
                  >
                    <s.icon size={15} aria-hidden />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Content */}
        <div className="min-w-0 flex-1 text-zinc-600 dark:text-zinc-300">
          <Section id="what" title="What is Universal Installer?">
            <p>
              A package installer for Android. It handles the formats the
              built-in installer cannot — split APK bundles, XAPK archives with
              OBB data — and gives you control over how each install happens,
              rather than a single confirm button.
            </p>
            <p className="mt-3">
              It works with no setup at all. Shizuku, root or Dhizuku are optional,
              and only unlock silent installs and the advanced options.
            </p>
          </Section>

          <Section id="start" title="Quick start">
            <ol className="flex list-decimal flex-col gap-2 pl-5">
              <li>
                Install Universal Installer and open it. On first run it asks
                for permission to install apps — Android requires this of any
                installer.
              </li>
              <li>
                Tap the pick button and choose an APK, or open an APK from any
                file manager and pick Universal Installer.
              </li>
              <li>
                The details sheet shows the app name, version, size and what is
                inside the package. Tap <strong>Details</strong> to see
                permissions and splits, or just tap <strong>Install</strong>.
              </li>
              <li>
                If anything about the package is risky — a downgrade, a
                signature mismatch, a VirusTotal detection — you get a warning
                first, with the fix offered right there.
              </li>
            </ol>
          </Section>

          <Section id="modes" title="Install modes">
            <p>
              The mode decides how the install is performed. You pick it in
              Settings → Installation.
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <Card
                icon={Smartphone}
                title="Package Installer (default)"
                body="No setup. Android shows its own confirmation for every install. All the advanced options below are ignored in this mode, because the system does not let a normal app use them."
              />
              <Card
                icon={Zap}
                title="Shizuku (and Porter bridge)"
                body="Installs silently and unlocks every option below. Needs the Shizuku app installed and running — started over wireless debugging or root. On phones and tablets, Porter can also serve the Shizuku bridge so you can run silent installs without switching workflows. Shizuku has to be restarted after each reboot unless your device is rooted."
              />
              <Card
                icon={Terminal}
                title="Root"
                body="Installs silently with no extra app to keep running. Needs a rooted device (Magisk, KernelSU and similar)."
              />
              <Card
                icon={ShieldCheck}
                title="Dhizuku"
                body="Silent installs with neither root nor ADB, shown as its own switch rather than a fourth mode. Dhizuku runs as device owner, so unlike Shizuku it keeps working after a reboot with nothing to restart. The catch is setup — device owner can only be granted on a device with no accounts signed in — and it supports Allow downgrade only; the other options below need Shizuku or Root."
              />
            </div>
            <p className="mt-4 text-sm">
              All modes include an automatic <strong>Stall Watchdog</strong> and Android 15+ foreground-service timeout handling so long or stuck installs surface clear actions instead of hanging silently.
            </p>
          </Section>

          <Section id="formats" title="Supported formats">
            <p>
              APK, browser-renamed <code className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-xs dark:bg-white/10">.apk.1</code> files,{" "}
              <code className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-xs dark:bg-white/10">application/octet-stream</code> share intents, APKS, XAPK, APKM, APK+, and ZIP archives that contain a package. Split bundles are unpacked and installed as one app, and OBB data inside an XAPK is copied to the right folder afterwards.
            </p>
            <p className="mt-3">
              You can also merge multiple individual split APKs manually into a single install session, choose which language/density/ABI splits to include, and rely on built-in fallback AXML, bundle, and signing-block parsing for packages targeting newer Android SDKs.
            </p>
          </Section>

          <Section id="inspector" title="APK Inspector & Analyzer">
            <p>
              Inspect any local package or installed app in depth right on your device before you install or keep it:
            </p>
            <ul className="mt-3 flex list-disc flex-col gap-2 pl-5">
              <li>
                <strong>AndroidManifest.xml viewer:</strong> Read, search, copy, and export the decoded manifest as an <code className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-xs dark:bg-white/10">.xml</code> file.
              </li>
              <li>
                <strong>16 KB Page Size checker (Android 15+):</strong> Verify whether 64-bit native <code className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-xs dark:bg-white/10">.so</code> libraries are 16 KB ELF-aligned for modern Android 15 and Android 16 devices.
              </li>
              <li>
                <strong>Security flags &amp; Exodus trackers:</strong> Check debuggable, cleartext HTTP, allowBackup, unprotected exported components, and known tracker signatures inside DEX bytecode.
              </li>
              <li>
                <strong>Certificate &amp; tech stack details:</strong> Inspect APK signing schemes (v1–v4), certificate expiry, SHA-256/MD5 fingerprints, framework stack, and DEX/native/resource/asset size breakdown.
              </li>
            </ul>
          </Section>

          <Section id="backup" title="APK Extractor, Backup & Debloater">
            <p>
              Extract and back up installed apps as APK/APKS with one tap straight into your Downloads folder using <strong>MediaStore.Downloads</strong> and SAF — <strong>no All-Files Access permission required</strong>.
            </p>
            <p className="mt-3">
              In the Manage tab, filter user and system apps, batch uninstall, export <strong>debloat lists</strong> for reuse, and submit eligible local APK backups directly to APKMirror with built-in duplicate-check submission history.
            </p>
          </Section>

          <Section id="transfer" title="Quick Drop, LAN Share & 8× URL Downloader">
            <p>
              Transfer packages wirelessly across Phone, Android TV, and Wear OS using <strong>Quick Drop</strong> (6-digit PIN with auto-expiring drops) or the built-in <strong>Wi-Fi LAN HTTP server</strong> and local web dashboard.
            </p>
            <p className="mt-3">
              The <strong>8× Multi-Connection URL Downloader</strong> splits direct package links dynamically across 1×/2×/4×/8× connections with parallel queues and Pause/Resume. Optional 1-tap Email OTP <strong>Cloud Sync</strong> keeps settings and supported history in sync across devices.
            </p>
          </Section>

          <Section id="options" title="Install options">
            <p>
              These need Shizuku or Root. Dhizuku supports only Allow downgrade,
              and on the default mode none of them have any effect.
            </p>
            {/* Phones: one card per option — a 3-column table never fits. */}
            <div className="mt-4 flex flex-col gap-3 md:hidden">
              {options.map((o) => (
                <div
                  key={o.name}
                  className="rounded-2xl border border-black/5 bg-white p-4 dark:border-white/10 dark:bg-white/5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="font-semibold text-zinc-900 dark:text-white">
                      {o.name}
                    </h3>
                    <span className="text-xs whitespace-nowrap text-zinc-500 dark:text-zinc-400">
                      {o.on}
                    </span>
                  </div>
                  <p className="mt-2 text-sm">{o.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-black/10 dark:border-white/10">
                    <th className="py-2 pr-4 font-semibold text-zinc-900 dark:text-white">
                      Option
                    </th>
                    <th className="py-2 pr-4 font-semibold text-zinc-900 dark:text-white">
                      Default
                    </th>
                    <th className="py-2 font-semibold text-zinc-900 dark:text-white">
                      What it does
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {options.map((o) => (
                    <tr
                      key={o.name}
                      className="border-b border-black/5 align-top dark:border-white/5"
                    >
                      <td className="py-3 pr-4 font-medium text-zinc-900 dark:text-white">
                        {o.name}
                      </td>
                      <td className="py-3 pr-4 whitespace-nowrap text-zinc-500 dark:text-zinc-400">
                        {o.on}
                      </td>
                      <td className="py-3">{o.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="profiles" title="Installer profiles">
            <p>
              A profile is a saved set of the options above that you attach to
              specific apps. Instead of flipping switches before each install,
              you set a profile once and it applies whenever you install that
              app. Without a profile, the global settings apply.
            </p>
          </Section>

          <Section id="virustotal" title="AppShield & VirusTotal security">
            <p>
              Every package can be checked before you install it with built-in <strong>AppShield</strong> and <strong>VirusTotal</strong> integration: fast MD5 &amp; SHA-256 hash lookup, deep bundle scanning up to <strong>650 MB</strong> (with automatic base APK fallback), a 0–100 safety score, corrupted APK pre-checks, and transparent false-positive reporting.
            </p>
            <p className="mt-3">
              Prefer using your own quota? Get a free VirusTotal API key at{" "}
              <a
                href="https://www.virustotal.com/gui/my-apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[color:var(--brand)] hover:underline"
              >
                virustotal.com
              </a>{" "}
              and paste it into Settings → Security. Turn on strict mode to be warned whenever you are about to install something that has never been scanned.
            </p>
          </Section>

          <Section id="tv" title="Android TV & Wear OS">
            <p>
              <strong>Android TV:</strong> A dedicated D-pad-first build with a floating navigation rail, <strong>Quick Drop</strong> 6-digit PIN receive, Wi-Fi LAN transfer, multi-threaded URL downloads, AppShield scan details, Shizuku/Root install engines, and APKMirror duplicate-check submissions — all usable with a remote.
            </p>
            <p className="mt-3">
              <strong>Wear OS:</strong> A smartwatch companion featuring round and square watch-face layouts, Shizuku &amp; Root install engines with custom install source (<code className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-xs dark:bg-white/10">-i</code>), Quick Drop PIN receive, direct URL download, APK extraction/backup, and Android 15+ service timeout stability.
            </p>
            <p className="mt-3">
              Each platform APK is available on{" "}
              <a
                href="https://github.com/pass-with-high-score/universal-installer/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[color:var(--brand)] hover:underline"
              >
                GitHub Releases
              </a>
              , and Phone, Tablet &amp; Wear OS are also on Google Play.
            </p>
          </Section>

          <Section id="troubleshooting" title="Troubleshooting">
            <div className="flex flex-col gap-5">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold text-balance text-zinc-900 dark:text-white">
                    {f.q}
                  </h3>
                  <p className="mt-1.5">{f.a}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 rounded-2xl border border-black/5 bg-white p-4 text-sm dark:border-white/10 dark:bg-white/5">
              Still stuck? Settings → Diagnostics collects a report you can
              attach to a{" "}
              <a
                href="https://github.com/pass-with-high-score/universal-installer/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[color:var(--brand)] hover:underline"
              >
                GitHub issue
              </a>
              . Include your Android version and which install mode you were
              using — those two answer most questions on their own.
            </p>
            <div className="mt-8 rounded-3xl border border-black/5 bg-gradient-to-br from-[color:var(--brand-soft)] to-white p-6 sm:p-7 dark:border-white/10 dark:from-[#2a1407] dark:to-zinc-950">
              <h3 className="text-lg font-semibold text-zinc-900 font-display dark:text-white">
                Want deeper walkthroughs?
              </h3>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-300">
                Browse step-by-step tutorials covering 16 KB page size checks, APK backups, Shizuku debloating, Quick Drop transfers, AppShield 650 MB scans, Wear OS, and Android TV.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/blog"
                  className="inline-flex h-10 items-center justify-center rounded-full bg-[color:var(--brand)] px-5 text-sm font-semibold text-white hover:bg-[color:var(--brand-dark)]"
                >
                  Explore 12 step-by-step guides →
                </Link>
                <Link
                  href="/tools/apk-analyzer"
                  className="inline-flex h-10 items-center justify-center rounded-full border border-black/10 bg-white px-5 text-sm font-semibold text-zinc-900 hover:bg-black/5 dark:border-white/15 dark:bg-white/5 dark:text-white"
                >
                  Try APK Analyzer
                </Link>
              </div>
            </div>
          </Section>
        </div>
      </div>
    </>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    // Clears whatever is stuck to the top when jumping to a section: header + the mobile
    // chip nav on small screens, header alone from lg up where that nav is hidden.
    <section id={id} className="scroll-mt-28 pb-10 lg:scroll-mt-24">
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 font-display dark:text-white">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Card({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-2xl border border-black/5 bg-white p-5 dark:border-white/10 dark:bg-white/5">
      <div className="flex items-center gap-2.5">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[color:var(--brand)]/10 text-[color:var(--brand)]">
          <Icon size={18} aria-hidden />
        </span>
        <h3 className="font-semibold text-zinc-900 dark:text-white">{title}</h3>
      </div>
      <p className="mt-2.5 text-sm">{body}</p>
    </div>
  );
}
