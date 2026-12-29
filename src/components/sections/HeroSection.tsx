"use client";

import React, { useEffect, useRef } from "react";
import { scrollStore } from "@/lib/scrollStore";

export function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsub = scrollStore.subscribe((p) => {
      // Fade and lift hero headline cleanly as the morning fog separates
      const t = Math.max(0, Math.min(1, p / 0.14));
      if (contentRef.current) {
        contentRef.current.style.opacity = String(Math.max(0, 1 - t * 1.35));
        contentRef.current.style.transform = `translate3d(0, ${(t * -52).toFixed(1)}px, 0)`;
      }
      if (hintRef.current) {
        hintRef.current.style.opacity = String(Math.max(0, 1 - t * 2.2));
      }
    });
    return () => unsub();
  }, []);

  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 pt-24 pb-24 text-center sm:px-8"
      aria-label="Hero — Above the Clouds"
    >
      <div
        ref={contentRef}
        className="mx-auto flex w-full max-w-4xl flex-col items-center will-change-transform"
      >
        <p className="label-eyebrow mb-5 text-lantern-gold drop-shadow-[0_2px_10px_rgba(10,18,16,0.65)] sm:mb-7">
          Banaue, Ifugao • Philippines
        </p>

        <h1 className="font-serif text-[clamp(2.9rem,8.4vw,7.4rem)] font-light leading-[0.96] tracking-[-0.015em] text-mist-white drop-shadow-[0_6px_28px_rgba(10,18,16,0.58)]">
          A Taste Above
          <br />
          <span className="italic text-mist-white/95">the Clouds.</span>
        </h1>

        <p className="mt-6 max-w-lg text-sm font-light leading-relaxed text-mist-white/92 drop-shadow-[0_2px_14px_rgba(10,18,16,0.72)] sm:mt-7 sm:text-base">
          Discover the soul of Filipino cuisine, embraced by the mountains of
          Ifugao.
        </p>

        <div className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:mt-10 sm:w-auto sm:flex-row sm:gap-6">
          <button
            type="button"
            onClick={() =>
              scrollStore.scrollToTarget("#reservation", { duration: 2.0 })
            }
            data-cursor="Reserve"
            className="w-full max-w-[260px] min-w-[200px] border border-mist-white/85 bg-midnight-forest/80 px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-mist-white backdrop-blur-sm transition-all duration-300 hover:border-harvest-gold hover:bg-harvest-gold hover:text-midnight-forest sm:w-auto"
          >
            Reserve a Table
          </button>

          <button
            type="button"
            onClick={() =>
              scrollStore.scrollToTarget("#our-story", { duration: 1.7 })
            }
            data-cursor="Discover"
            className="editorial-link py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-mist-white drop-shadow-[0_2px_10px_rgba(10,18,16,0.7)] transition-opacity hover:opacity-80"
          >
            Explore the Journey
          </button>
        </div>
      </div>

      {/* Bottom center scroll cue */}
      <div
        ref={hintRef}
        className="pointer-events-none absolute bottom-16 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 sm:bottom-9"
      >
        <span className="text-[10px] uppercase tracking-[0.26em] text-midnight-forest/85">
          Scroll to Discover
        </span>
        <div className="h-11 w-px bg-midnight-forest/25">
          <div className="animate-scroll-line h-full w-full bg-midnight-forest/80" />
        </div>
      </div>
    </section>
  );
}
