"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Smartphone, Tv, Watch, X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

export type GalleryItem = {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
};

type PlatformKey = "phone" | "tv" | "wear";

type Props = {
  phone: GalleryItem[];
  tv: GalleryItem[];
  wear: GalleryItem[];
};

const tabs: { key: PlatformKey; label: string; icon: typeof Smartphone }[] = [
  { key: "phone", label: "Phone & Tablet", icon: Smartphone },
  { key: "tv", label: "Android TV", icon: Tv },
  { key: "wear", label: "Wear OS", icon: Watch },
];

export default function ShowcaseGallery({ phone, tv, wear }: Props) {
  const [activeTab, setActiveTab] = useState<PlatformKey>("phone");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const itemsByTab: Record<PlatformKey, GalleryItem[]> = { phone, tv, wear };
  const currentItems = itemsByTab[activeTab];
  const activeItem = lightboxIndex !== null ? currentItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % currentItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + currentItems.length) % currentItems.length
        );
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex, currentItems.length]);

  const handleTabChange = (key: PlatformKey) => {
    setActiveTab(key);
    setLightboxIndex(null);
  };

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + currentItems.length) % currentItems.length
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % currentItems.length
    );
  };

  return (
    <div>
      {/* Segmented M3 Expressive Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div
          role="tablist"
          aria-label="Choose platform screenshots"
          className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[color:var(--border-subtle)] bg-[color:var(--surface-soft)] p-1.5"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.key;
            const count = itemsByTab[tab.key].length;
            return (
              <button
                key={tab.key}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleTabChange(tab.key)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  isSelected
                    ? "bg-[color:var(--surface)] text-stone-900 shadow-sm dark:text-stone-50"
                    : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
                }`}
              >
                <Icon
                  size={16}
                  aria-hidden
                  className={isSelected ? "text-[color:var(--brand)]" : ""}
                />
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    isSelected
                      ? "bg-[color:var(--brand-soft)] text-[color:var(--brand-dark)] dark:text-orange-300"
                      : "bg-black/5 text-stone-500 dark:bg-white/10 dark:text-stone-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Platform Grid */}
      {activeTab === "phone" && (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {phone.map((item, idx) => (
            <figure key={item.src} className="group flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative overflow-hidden rounded-[1.75rem] bg-stone-900/95 p-1.5 shadow-md ring-1 ring-black/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-stone-800 dark:ring-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand)]"
                aria-label={`Open ${item.label} screenshot`}
              >
                <div className="overflow-hidden rounded-[1.35rem] bg-white">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-stone-900/75 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                >
                  <ZoomIn size={15} />
                </span>
              </button>
              <figcaption className="text-center text-xs font-semibold text-stone-600 dark:text-stone-400">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {activeTab === "tv" && (
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {tv.map((item, idx) => (
            <figure key={item.src} className="group flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative overflow-hidden rounded-2xl bg-stone-950 p-2 shadow-lg ring-1 ring-black/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:ring-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand)]"
                aria-label={`Open ${item.label} screenshot`}
              >
                <div className="overflow-hidden rounded-xl bg-black">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-4 bottom-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                >
                  <ZoomIn size={15} />
                </span>
              </button>
              <figcaption className="text-center text-xs font-semibold text-stone-600 dark:text-stone-400">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {activeTab === "wear" && (
        <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {wear.map((item, idx) => (
            <figure key={item.src} className="group flex flex-col items-center gap-2.5">
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative w-full max-w-[230px] overflow-hidden rounded-full border-[6px] border-stone-900 bg-black p-1 shadow-lg ring-1 ring-stone-700/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand)]"
                aria-label={`Open ${item.label} screenshot`}
              >
                <div className="overflow-hidden rounded-full bg-black">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
              </button>
              <figcaption className="text-center text-xs font-semibold text-stone-600 dark:text-stone-400">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      <p className="mt-5 text-center text-xs text-stone-500 dark:text-stone-500">
        Click any screenshot to enlarge · Use arrow keys to browse
      </p>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.label}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close preview"
            className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X size={20} aria-hidden />
          </button>

          {currentItems.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous screenshot"
              className="absolute left-3 sm:left-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <ChevronLeft size={22} aria-hidden />
            </button>
          )}

          <div
            className="relative flex max-h-[88vh] max-w-[92vw] flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activeItem.src}
              alt={activeItem.alt}
              width={activeItem.width}
              height={activeItem.height}
              className="max-h-[80vh] w-auto rounded-2xl shadow-2xl object-contain"
              priority
            />
            <div className="flex items-center gap-3 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
              <span>{activeItem.label}</span>
              <span className="text-white/50">
                {lightboxIndex + 1} / {currentItems.length}
              </span>
            </div>
          </div>

          {currentItems.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next screenshot"
              className="absolute right-3 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <ChevronRight size={22} aria-hidden />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
