"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useModalLock } from "@/lib/useModalLock";

const GALLERY_ITEMS = [
  {
    src: "/images/gallery-terrace-sun.webp",
    title: "Batad Amphitheater Vista",
    category: "Banaue Rice Terraces",
    span: "md:col-span-7 aspect-[16/10]",
  },
  {
    src: "/images/exp-architecture.webp",
    title: "Ifugao Timber Dwelling",
    category: "Architecture",
    span: "md:col-span-5 aspect-[4/5]",
  },
  {
    src: "/images/food-adobo.webp",
    title: "Ember-Finished Adobo",
    category: "Filipino Kitchen",
    span: "md:col-span-4 aspect-[4/5]",
  },
  {
    src: "/images/gallery-weaving.webp",
    title: "Cordillera Loom Craft",
    category: "Local Heritage",
    span: "md:col-span-4 aspect-[4/3]",
  },
  {
    src: "/images/exp-table.webp",
    title: "Clay-Pot Feast After Dusk",
    category: "Filipino Table",
    span: "md:col-span-4 aspect-[4/5]",
  },
  {
    src: "/images/story-mist.webp",
    title: "Morning Fog Drifting",
    category: "Dawn Above the Clouds",
    span: "md:col-span-6 aspect-[16/10]",
  },
  {
    src: "/images/food-halohalo.webp",
    title: "Hiraya Halo-Halo",
    category: "Panghimagas",
    span: "md:col-span-6 aspect-[16/10]",
  },
  {
    src: "/images/exp-kitchen.webp",
    title: "Open-Fire Hearth",
    category: "Traditional Cooking",
    span: "md:col-span-5 aspect-[4/5]",
  },
  {
    src: "/images/gallery-rice-stalks.webp",
    title: "Terrace Trail at Dusk",
    category: "Ifugao Landscape",
    span: "md:col-span-7 aspect-[16/10]",
  },
  {
    src: "/images/food-sinigang.webp",
    title: "Tamarind Broth for Cool Nights",
    category: "Comfort Classics",
    span: "md:col-span-12 aspect-[21/9]",
  },
];

export function GallerySection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const prev = () =>
    setLightboxIdx((i) =>
      i === null ? null : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  const next = () =>
    setLightboxIdx((i) =>
      i === null ? null : (i + 1) % GALLERY_ITEMS.length
    );

  useModalLock(lightboxIdx !== null, () => setLightboxIdx(null));

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  return (
    <section
      id="gallery"
      className="relative z-10 bg-midnight-forest px-5 py-28 pb-32 text-mist-white sm:px-8 sm:py-32 lg:px-14 lg:pr-20"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-mist-white/15 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="label-eyebrow mb-4 text-lantern-gold/90">
              07 / Gallery
            </p>
            <h2 className="font-serif text-[clamp(2.5rem,5.4vw,4.8rem)] font-light leading-[1.03]">
              Memories in
              <br />
              <span className="italic text-lantern-gold">the Making.</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs font-light leading-relaxed text-fog-gray/80 sm:text-sm">
            Select any frame to step closer — use arrow keys or swipe gestures
            to move through the quiet rhythms of a day at Hiraya.
          </p>
        </div>

        {/* Asymmetrical editorial masonry grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-7">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.src + idx}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              data-cursor="View"
              className={`group relative overflow-hidden bg-mountain-navy/60 text-left focus-visible:outline-harvest-gold ${item.span}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-cinema group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-forest/80 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-[10px] uppercase tracking-[0.22em] text-lantern-gold/90">
                  {item.category}
                </p>
                <p className="mt-1 font-serif text-xl font-light text-mist-white sm:text-2xl">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Full-Screen Lightbox */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery image: ${GALLERY_ITEMS[lightboxIdx].title}`}
          className="fixed inset-0 z-[140] flex flex-col items-center justify-center bg-[#0a1210]/96 p-5 backdrop-blur-md"
          onClick={() => setLightboxIdx(null)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            if (delta > 50) prev();
            if (delta < -50) next();
            touchStartX.current = null;
          }}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center border border-mist-white/25 text-mist-white transition-colors hover:border-harvest-gold hover:text-lantern-gold"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous photograph"
            className="absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-mist-white/25 text-mist-white transition-colors hover:border-harvest-gold hover:text-lantern-gold sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next photograph"
            className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-mist-white/25 text-mist-white transition-colors hover:border-harvest-gold hover:text-lantern-gold sm:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            className="relative flex max-h-[82vh] max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={GALLERY_ITEMS[lightboxIdx].src}
              alt={GALLERY_ITEMS[lightboxIdx].title}
              className="max-h-[70vh] w-auto object-contain"
            />
            <div className="mt-5 flex w-full items-baseline justify-between gap-6 text-mist-white">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-lantern-gold">
                  {GALLERY_ITEMS[lightboxIdx].category}
                </p>
                <p className="font-serif text-2xl font-light">
                  {GALLERY_ITEMS[lightboxIdx].title}
                </p>
              </div>
              <span className="text-xs tabular-nums tracking-[0.2em] text-fog-gray/75">
                {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                {String(GALLERY_ITEMS.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
