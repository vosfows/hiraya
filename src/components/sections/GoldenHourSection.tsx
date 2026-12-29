"use client";

import React, { useEffect, useRef } from "react";
import { scrollStore } from "@/lib/scrollStore";

export function GoldenHourSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const firstRef = useRef<HTMLDivElement>(null);
  const secondRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const local = Math.max(0, Math.min(1, -rect.top / total));

      // Clean sequential crossfade: first fades out completely before second appears
      const o1 =
        local < 0.08
          ? Math.min(1, local / 0.08)
          : local < 0.36
          ? 1
          : Math.max(0, 1 - (local - 0.36) / 0.14);
      const o2 =
        local < 0.54
          ? 0
          : Math.min(1, (local - 0.54) / 0.16);

      if (firstRef.current) {
        firstRef.current.style.opacity = o1.toFixed(3);
        firstRef.current.style.transform = `translate3d(0, ${((1 - o1) * 20).toFixed(1)}px, 0)`;
        firstRef.current.style.pointerEvents = o1 > 0.35 ? "auto" : "none";
      }
      if (secondRef.current) {
        secondRef.current.style.opacity = o2.toFixed(3);
        secondRef.current.style.transform = `translate3d(0, ${((1 - o2) * 22).toFixed(1)}px, 0)`;
        secondRef.current.style.pointerEvents = o2 > 0.35 ? "auto" : "none";
      }
    };

    const unsub = scrollStore.subscribe(onScroll);
    onScroll();
    return () => unsub();
  }, []);

  return (
    <section
      id="golden-hour"
      ref={sectionRef}
      className="relative z-10 min-h-[210vh]"
      aria-label="Golden Hour — The Signature Experience"
    >
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center px-5 text-center sm:px-8">
        {/* Soft vignette for legible golden typography without covering the terraces */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(16,24,22,0.48)_0%,rgba(16,24,22,0.14)_58%,transparent_100%)]"
        />

        <div className="relative h-64 w-full max-w-4xl">
          <div
            ref={firstRef}
            className="absolute inset-0 flex flex-col items-center justify-center will-change-transform"
          >
            <p className="label-eyebrow mb-5 text-lantern-gold">
              05 / Golden Hour · 05:00 PM
            </p>
            <h2 className="font-serif text-[clamp(2.9rem,6.8vw,6.2rem)] font-light leading-[1.0] text-mist-white drop-shadow-[0_6px_26px_rgba(10,18,16,0.65)]">
              Some Moments
              <br />
              <span className="italic text-lantern-gold">Deserve to Last.</span>
            </h2>
          </div>

          <div
            ref={secondRef}
            className="absolute inset-0 flex flex-col items-center justify-center will-change-transform"
            style={{ opacity: 0, pointerEvents: "none" }}
          >
            <p className="label-eyebrow mb-4 text-lantern-gold/90">
              Golden Hour · Banaue, Ifugao
            </p>
            <p className="font-serif text-[clamp(2.4rem,5.2vw,4.4rem)] font-light italic tracking-wide text-warm-amber drop-shadow-[0_4px_22px_rgba(10,18,16,0.72)]">
              Stay for the Sunset.
            </p>
            <button
              type="button"
              onClick={() =>
                scrollStore.scrollToTarget("#reservation", { duration: 2.0 })
              }
              data-cursor="Reserve"
              className="mt-8 border border-lantern-gold/85 bg-midnight-forest/60 px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.24em] text-lantern-gold backdrop-blur-sm transition-all duration-300 hover:bg-harvest-gold hover:text-midnight-forest"
            >
              Reserve Sunset Dining
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
