"use client";

import React, { useEffect, useRef, useState } from "react";
import { Download, Printer, X } from "lucide-react";
import {
  MENU_CATEGORIES,
  generateDownloadableMenuHtml,
  type Dish,
} from "@/data/menu";
import { useModalLock } from "@/lib/useModalLock";

export function MenuSection() {
  const [hoveredDish, setHoveredDish] = useState<Dish | null>(null);
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);
  const [canHover, setCanHover] = useState(false);

  // 60 FPS spring-interpolated hover preview ref (zero React re-renders per mouse move)
  const previewRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });

  useModalLock(Boolean(selectedDish), () => setSelectedDish(null));

  useEffect(() => {
    const hoverOk = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setCanHover(hoverOk);
    if (!hoverOk) return;

    let rafId = 0;
    const tick = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.16;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.16;
      if (previewRef.current) {
        const w = 192;
        const h = 236;
        const clampedX = Math.max(16, Math.min(window.innerWidth - w - 16, currentPos.current.x + 26));
        const clampedY = Math.max(16, Math.min(window.innerHeight - h - 16, currentPos.current.y - h / 2));
        previewRef.current.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!canHover) return;
    targetPos.current.x = e.clientX;
    targetPos.current.y = e.clientY;
  };

  const handleDownloadMenu = () => {
    const html = generateDownloadableMenuHtml();
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "hiraya-menu-banaue.html";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handlePrintMenu = () => {
    const html = generateDownloadableMenuHtml();
    const win = window.open("", "_blank", "width=860,height=920");
    if (!win) return;
    win.document.write(html);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 300);
  };

  return (
    <section
      id="menu"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredDish(null)}
      className="paper-surface relative z-10 overflow-hidden px-5 py-24 pb-28 text-midnight-forest sm:px-8 sm:py-28 lg:px-14 lg:pr-20"
    >
      {/* Subtle contour watermark */}
      <svg
        viewBox="0 0 1440 420"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 w-full opacity-[0.12]"
      >
        <path
          d="M0 180 C280 90, 560 240, 920 120 C1180 40, 1340 120, 1440 100"
          stroke="#233D2B"
          strokeWidth="1.2"
        />
        <path
          d="M0 260 C320 165, 640 315, 980 205 C1200 135, 1350 205, 1440 185"
          stroke="#72864A"
          strokeWidth="1"
        />
      </svg>

      <div className="relative mx-auto max-w-[1340px]">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-8 border-b border-midnight-forest/15 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="label-eyebrow mb-4 text-forest-green/80">
              03 / The Menu · 02:00 PM
            </p>
            <h2 className="font-serif text-[clamp(2.6rem,5.6vw,5rem)] font-light leading-[1.02]">
              From Our Land,
              <br />
              <span className="italic text-burnt-terracotta">To Your Table.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm font-light leading-relaxed text-midnight-forest/75 sm:text-base">
              A celebration of familiar flavors, regional ingredients, and the
              stories behind every Filipino meal.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePrintMenu}
              data-cursor="View"
              className="inline-flex w-fit items-center gap-2.5 border border-midnight-forest/25 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-midnight-forest transition-all duration-300 hover:border-harvest-gold hover:text-burnt-terracotta"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / PDF
            </button>
            <button
              type="button"
              onClick={handleDownloadMenu}
              data-cursor="View"
              className="inline-flex w-fit items-center gap-3 border border-midnight-forest/40 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-midnight-forest transition-all duration-300 hover:border-forest-green hover:bg-forest-green hover:text-mist-white"
            >
              <Download className="h-3.5 w-3.5" />
              Download Menu
            </button>
          </div>
        </div>

        {/* All 7 categories displayed editorially (no tabs) */}
        <div className="mt-16 space-y-20 sm:space-y-24">
          {MENU_CATEGORIES.map((category, catIdx) => {
            const imageLeft = catIdx % 2 === 1;
            return (
              <div
                key={category.id}
                id={`menu-${category.id}`}
                className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16"
              >
                {/* Category photography */}
                <div
                  className={`lg:col-span-5 ${
                    imageLeft ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="sticky top-28">
                    <div className="aspect-[4/5] w-full overflow-hidden bg-fog-gray/30">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={category.featureImage}
                        alt={category.featureAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-cinema hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-forest-green/70">
                      0{catIdx + 1} · {category.tagalog}
                    </p>
                  </div>
                </div>

                {/* Dish list */}
                <div
                  className={`lg:col-span-7 ${
                    imageLeft ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="mb-10">
                    <h3 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-tight text-midnight-forest">
                      <span className="italic text-forest-green">
                        {category.tagalog}
                      </span>{" "}
                      <span className="text-midnight-forest/35">—</span>{" "}
                      {category.english}
                    </h3>
                    <p className="mt-2.5 max-w-lg text-sm font-light leading-relaxed text-midnight-forest/70">
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="divide-y divide-midnight-forest/15 border-y border-midnight-forest/15">
                    {category.dishes.map((dish) => {
                      const isExpandedMobile = mobileExpandedId === dish.id;
                      return (
                        <div key={dish.id} className="py-4">
                          <button
                            type="button"
                            onMouseEnter={() => canHover && setHoveredDish(dish)}
                            onMouseLeave={() => canHover && setHoveredDish(null)}
                            onClick={() => {
                              if (window.innerWidth < 1024) {
                                setMobileExpandedId(
                                  isExpandedMobile ? null : dish.id
                                );
                              } else {
                                setSelectedDish(dish);
                              }
                            }}
                            data-cursor="View"
                            className="group w-full text-left focus-visible:outline-harvest-gold"
                          >
                            <div className="flex items-baseline justify-between gap-4">
                              <span className="font-serif text-xl font-normal text-midnight-forest transition-colors duration-300 group-hover:text-burnt-terracotta sm:text-2xl">
                                {dish.name}
                              </span>
                              <span className="h-px flex-1 bg-midnight-forest/10 transition-colors duration-300 group-hover:bg-harvest-gold/60" />
                              <span className="shrink-0 font-sans text-sm font-medium tabular-nums text-forest-green">
                                ₱{dish.price.toLocaleString("en-PH")}
                              </span>
                            </div>
                            <p className="mt-1.5 max-w-xl text-xs font-light leading-relaxed text-midnight-forest/72 sm:text-[13px]">
                              {dish.description}
                            </p>
                          </button>

                          {/* Mobile inline image reveal on tap */}
                          {isExpandedMobile && (
                            <div className="mt-4 overflow-hidden lg:hidden">
                              <div className="flex flex-col gap-3 bg-mist-white/70 p-3">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={dish.image}
                                  alt={dish.name}
                                  className="aspect-[16/10] w-full object-cover"
                                />
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] uppercase tracking-[0.16em] text-forest-green/80">
                                    {dish.originNote || "Freshly prepared to order"}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => setSelectedDish(dish)}
                                    className="text-[11px] font-medium uppercase tracking-[0.16em] text-burnt-terracotta underline underline-offset-4"
                                  >
                                    Details
                                  </button>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop 60 FPS spring-interpolated floating dish preview (edge-clamped) */}
      {canHover && (
        <div
          ref={previewRef}
          className={`pointer-events-none fixed left-0 top-0 z-50 h-[236px] w-[192px] overflow-hidden border border-mist-white/60 shadow-2xl transition-opacity duration-200 will-change-transform ${
            hoveredDish ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden="true"
        >
          {hoveredDish && (
            <div key={hoveredDish.id} className="animate-preview-in relative h-full w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={hoveredDish.image}
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight-forest/88 to-transparent px-3 py-2.5">
                <p className="font-serif text-sm text-mist-white">
                  {hoveredDish.name}
                </p>
                <p className="text-[10px] tabular-nums tracking-[0.14em] text-lantern-gold">
                  ₱{hoveredDish.price.toLocaleString("en-PH")}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Accessible Dish Detail Modal */}
      {selectedDish && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
          className="fixed inset-0 z-[130] flex items-center justify-center bg-midnight-forest/80 p-5 backdrop-blur-sm"
          onClick={() => setSelectedDish(null)}
        >
          <div
            className="relative grid w-full max-w-2xl grid-cols-1 overflow-hidden bg-warm-ivory text-midnight-forest sm:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedDish(null)}
              aria-label="Close dish details"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center bg-midnight-forest/80 text-mist-white transition-colors hover:bg-harvest-gold hover:text-midnight-forest"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[4/3] sm:aspect-auto sm:h-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedDish.image}
                alt={selectedDish.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-8">
              <div>
                <p className="label-eyebrow text-burnt-terracotta">
                  Hiraya Kitchen
                </p>
                <h3
                  id="dish-modal-title"
                  className="mt-2 font-serif text-3xl font-light leading-tight"
                >
                  {selectedDish.name}
                </h3>
                <p className="mt-1 font-sans text-base font-medium tabular-nums text-forest-green">
                  ₱{selectedDish.price.toLocaleString("en-PH")}
                </p>
                <p className="mt-5 text-sm font-light leading-relaxed text-midnight-forest/80">
                  {selectedDish.description}
                </p>
                {selectedDish.originNote && (
                  <p className="mt-4 border-l border-harvest-gold pl-3 text-xs italic text-forest-green/85">
                    {selectedDish.originNote}
                  </p>
                )}
              </div>

              {selectedDish.dietary && selectedDish.dietary.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {selectedDish.dietary.map((tag) => (
                    <span
                      key={tag}
                      className="border border-forest-green/30 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-forest-green"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
