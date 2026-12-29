"use client";

import React, { useEffect, useState } from "react";
import { scrollStore } from "@/lib/scrollStore";
import { getAtmosphereState } from "@/lib/timeOfDay";
import { Moon, Sun, Sunrise, Sunset } from "lucide-react";

export function TimeIndicator() {
  const [state, setState] = useState({
    clock: "05:30 AM",
    phaseLabel: "Morning Mist",
    phaseId: "morning",
    navTheme: "dark" as "light" | "dark",
  });

  useEffect(() => {
    let lastKey = "";
    const unsub = scrollStore.subscribe((p) => {
      const s = getAtmosphereState(p);
      const key = `${s.clock}-${s.phaseId}`;
      if (key !== lastKey) {
        lastKey = key;
        setState({
          clock: s.clock,
          phaseLabel: s.phaseLabel,
          phaseId: s.phaseId,
          navTheme: s.navTheme,
        });
      }
    });
    return () => unsub();
  }, []);

  const renderIcon = () => {
    const cls = "h-3.5 w-3.5 shrink-0";
    switch (state.phaseId) {
      case "morning":
      case "sunrise":
        return <Sunrise className={cls} />;
      case "golden":
      case "sunset":
        return <Sunset className={cls} />;
      case "blue-hour":
      case "evening":
        return <Moon className={cls} />;
      default:
        return <Sun className={cls} />;
    }
  };

  const isLightInk = state.navTheme === "light";

  return (
    <div
      className={`fixed bottom-4 left-4 z-40 flex items-center gap-2 border px-2.5 py-1.5 backdrop-blur-sm transition-colors duration-500 sm:bottom-6 sm:left-7 sm:gap-2.5 sm:px-3 ${
        isLightInk
          ? "border-mist-white/20 bg-midnight-forest/45 text-mist-white"
          : "border-midnight-forest/15 bg-mist-white/65 text-midnight-forest"
      }`}
      aria-live="polite"
      aria-label={`Current time in the journey: ${state.clock}, ${state.phaseLabel}`}
    >
      <span className="text-harvest-gold">{renderIcon()}</span>
      <span className="font-sans text-[11px] font-medium tabular-nums tracking-[0.16em]">
        {state.clock}
      </span>
      <span className="hidden h-3 w-px bg-current opacity-25 sm:inline-block" />
      <span className="hidden text-[10px] uppercase tracking-[0.2em] opacity-80 sm:inline">
        {state.phaseLabel}
      </span>
    </div>
  );
}
