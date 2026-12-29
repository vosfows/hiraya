"use client";

import React, { useEffect, useState } from "react";
import { scrollStore } from "@/lib/scrollStore";
import { SCENERY_STOPS, getAtmosphereState } from "@/lib/timeOfDay";
import { CloudFog, Moon, Sun, Sunrise, Sunset, Trees } from "lucide-react";

const ICONS = [CloudFog, Sunrise, Trees, Sun, Sunset, Moon];

export function SceneryNavigator() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isLightInk, setIsLightInk] = useState(false);
  const [inEditorial, setInEditorial] = useState(false);

  useEffect(() => {
    const unsub = scrollStore.subscribe((p) => {
      setProgress(p);
      setIsLightInk(getAtmosphereState(p).navTheme === "light");
      setInEditorial(p >= 0.14 && p <= 0.59);
      let best = 0;
      let bestDist = Infinity;
      SCENERY_STOPS.forEach((stop, i) => {
        const d = Math.abs(p - stop.progress);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActiveIdx(best);
    });
    return () => unsub();
  }, []);

  const handleJump = (id: string, fallbackProgress: number) => {
    const el = document.getElementById(id);
    if (el) {
      scrollStore.scrollToTarget(`#${id}`, { duration: 1.9 });
    } else {
      scrollStore.scrollToProgress(fallbackProgress, 1.9);
    }
  };

  return (
    <nav
      aria-label="Scenery time-of-day navigator"
      className={`fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 transition-opacity duration-500 md:flex lg:right-4 ${
        inEditorial ? "opacity-45 hover:opacity-100" : "opacity-100"
      }`}
    >
      <div
        className={`relative flex flex-col items-center gap-4 border py-3.5 px-2 backdrop-blur-sm transition-colors duration-500 ${
          isLightInk
            ? "border-mist-white/15 bg-midnight-forest/35 text-mist-white"
            : "border-midnight-forest/15 bg-mist-white/55 text-midnight-forest"
        }`}
      >
        {/* Thin vertical progress rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-3.5 top-3.5 left-1/2 w-px -translate-x-1/2 bg-current opacity-15"
        >
          <div
            className="w-full origin-top bg-harvest-gold transition-transform duration-150"
            style={{
              height: "100%",
              transform: `scaleY(${progress.toFixed(3)})`,
            }}
          />
        </div>

        {SCENERY_STOPS.map((stop, idx) => {
          const Icon = ICONS[idx];
          const isActive = idx === activeIdx;
          return (
            <button
              key={stop.id}
              type="button"
              onClick={() => handleJump(stop.id, stop.progress)}
              data-cursor="Explore"
              aria-label={`Jump to ${stop.clock} — ${stop.label}`}
              aria-current={isActive ? "step" : undefined}
              className={`group relative z-10 flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 ${
                isActive
                  ? "border-harvest-gold bg-harvest-gold text-midnight-forest scale-110"
                  : isLightInk
                  ? "border-mist-white/25 bg-midnight-forest/70 text-mist-white/75 hover:border-harvest-gold hover:text-lantern-gold"
                  : "border-midnight-forest/20 bg-mist-white/85 text-midnight-forest/75 hover:border-harvest-gold hover:text-forest-green"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="pointer-events-none absolute right-9 whitespace-nowrap border border-mist-white/15 bg-midnight-forest/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-mist-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                {stop.clock} · {stop.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
