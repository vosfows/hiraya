"use client";

import React, { useState } from "react";
import { ArrowUp, X } from "lucide-react";
import { scrollStore } from "@/lib/scrollStore";
import { HirayaEmblem } from "../HirayaEmblem";
import creditsData from "@/data/assetCredits.json";
import { useModalLock } from "@/lib/useModalLock";

export function FooterSection() {
  const [creditsOpen, setCreditsOpen] = useState(false);
  useModalLock(creditsOpen, () => setCreditsOpen(false));

  return (
    <footer
      id="visit-us"
      className="relative z-10 overflow-hidden bg-gradient-to-b from-midnight-forest/55 via-[#0b1514]/88 to-[#070d0c] px-5 pt-24 pb-28 text-mist-white sm:px-8 sm:pt-32 lg:px-14 lg:pr-20"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Closing poetic statement */}
        <div className="mb-20 text-center">
          <p className="label-eyebrow mb-4 text-lantern-gold/80">
            Good Night, Banaue
          </p>
          <p className="font-serif text-[clamp(2.4rem,5.5vw,4.8rem)] font-light italic text-lantern-gold">
            Hanggang sa muli.
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.24em] text-fog-gray/70">
            Until we meet again.
          </p>

          <button
            type="button"
            onClick={() => scrollStore.scrollToProgress(0, 2.8)}
            data-cursor="Discover"
            className="mt-10 inline-flex items-center gap-3 border border-lantern-gold/60 px-7 py-3 text-[11px] uppercase tracking-[0.22em] text-lantern-gold transition-all duration-300 hover:bg-harvest-gold hover:text-midnight-forest"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Return to Sunrise
          </button>
        </div>

        {/* Footer columns */}
        <div className="grid grid-cols-1 gap-10 border-t border-mist-white/15 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-harvest-gold">
              Location
            </p>
            <p className="mt-3 text-sm font-light leading-relaxed text-mist-white/85">
              Banaue, Ifugao
              <br />
              Cordillera Administrative Region
              <br />
              Philippines
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-harvest-gold">
              Opening Hours
            </p>
            <p className="mt-3 text-sm font-light leading-relaxed text-mist-white/85">
              Daily · 6:30 AM – 9:30 PM
              <br />
              Breakfast at Sunrise
              <br />
              Sunset Seating from 4:45 PM
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-harvest-gold">
              Contact
            </p>
            <p className="mt-3 text-sm font-light leading-relaxed text-mist-white/85">
              reservations@hiraya.example
              <br />
              Social: @hirayabanaue
              <br />
              Instagram · Facebook
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-harvest-gold">
              Explore
            </p>
            <ul className="mt-3 space-y-2 text-sm font-light text-mist-white/80">
              {[
                ["Our Story", "#our-story"],
                ["Experience", "#experience"],
                ["Menu", "#menu"],
                ["Gallery", "#gallery"],
                ["Reserve a Table", "#reservation"],
              ].map(([label, href]) => (
                <li key={href}>
                  <button
                    type="button"
                    onClick={() => scrollStore.scrollToTarget(href, { duration: 1.6 })}
                    className="editorial-link transition-colors hover:text-lantern-gold"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div className="flex flex-col items-center border-t border-mist-white/10 pt-14">
          <HirayaEmblem className="mb-3 h-7 w-10 text-mist-white/80" />
          <p className="select-none font-serif text-[clamp(3.6rem,15vw,13rem)] font-light leading-none tracking-[0.28em] text-mist-white/90">
            HIRAYA
          </p>
        </div>

        {/* Legal & photography attribution */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-mist-white/10 pt-7 text-[11px] tracking-[0.14em] text-fog-gray/65 sm:flex-row">
          <p>© {new Date().getFullYear()} HIRAYA · Banaue, Ifugao. Concept showcase.</p>
          <button
            type="button"
            onClick={() => setCreditsOpen(true)}
            className="underline underline-offset-4 transition-colors hover:text-lantern-gold"
          >
            Photography & Asset Credits ({creditsData.length})
          </button>
        </div>
      </div>

      {/* Asset credits modal */}
      {creditsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="credits-modal-title"
          className="fixed inset-0 z-[150] flex items-center justify-center bg-midnight-forest/88 p-5 backdrop-blur-sm"
          onClick={() => setCreditsOpen(false)}
        >
          <div
            className="relative max-h-[82vh] w-full max-w-3xl overflow-y-auto border border-mist-white/20 bg-midnight-forest p-7 text-mist-white sm:p-9"
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
          >
            <button
              type="button"
              onClick={() => setCreditsOpen(false)}
              aria-label="Close asset credits"
              className="sticky top-0 float-right flex h-9 w-9 items-center justify-center border border-mist-white/20 bg-midnight-forest hover:border-harvest-gold"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="label-eyebrow text-lantern-gold">Attribution</p>
            <h3 id="credits-modal-title" className="mt-2 font-serif text-3xl font-light">
              Wikimedia Commons Photography
            </h3>
            <p className="mt-2 text-xs text-fog-gray/80">
              All landscape and Filipino dish photographs are openly licensed via Wikimedia Commons and optimized locally as WebP.
            </p>
            <ul className="mt-6 divide-y divide-mist-white/10 text-xs">
              {creditsData.map((c) => (
                <li key={c.key} className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center">
                  <div className="truncate pr-4">
                    <span className="font-medium text-mist-white">{c.key}</span>
                    <span className="mx-2 text-fog-gray/40">·</span>
                    <span className="text-fog-gray/80">{c.author}</span>
                  </div>
                  <a
                    href={c.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 text-lantern-gold underline underline-offset-2"
                  >
                    {c.license}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </footer>
  );
}
