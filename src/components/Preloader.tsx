"use client";

import React, { useEffect, useState } from "react";

const WORDMARK = "HIRAYA".split("");

export function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [stage, setStage] = useState<"drawing" | "mist" | "done">("drawing");

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setStage("done");
      onComplete?.();
      return;
    }

    let cancelled = false;
    const minTimer = new Promise((r) => setTimeout(r, 1550));
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const heroReady = new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = "/images/banaue-master.webp";
      setTimeout(resolve, 2400);
    });

    Promise.all([minTimer, fontsReady, heroReady]).then(() => {
      if (cancelled) return;
      setStage("mist");
      setTimeout(() => {
        if (cancelled) return;
        setStage("done");
        onComplete?.();
      }, 950);
    });

    return () => {
      cancelled = true;
    };
  }, [onComplete]);

  if (stage === "done") return null;

  return (
    <div
      role="status"
      aria-label="Loading Hiraya"
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center transition-opacity duration-[900ms] ease-cinema ${
        stage === "mist"
          ? "pointer-events-none bg-mist-white opacity-0"
          : "bg-midnight-forest opacity-100"
      }`}
    >
      {/* Dispersing white mist veil */}
      <div
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(243,241,232,0.92)_0%,rgba(243,241,232,0.55)_45%,transparent_80%)] transition-all duration-[950ms] ${
          stage === "mist" ? "scale-150 opacity-100" : "scale-75 opacity-0"
        }`}
      />

      <div className="relative flex flex-col items-center gap-6 px-6 text-center">
        {/* Hand-drawn terrace contour lines + rising golden sun */}
        <svg
          viewBox="0 0 220 110"
          fill="none"
          className="h-24 w-48 sm:h-28 sm:w-56"
          aria-hidden="true"
        >
          <circle
            cx="110"
            cy="42"
            r="14"
            fill="#D6A354"
            className="animate-[gentleFloat_3s_ease-in-out_infinite]"
            style={{
              opacity: stage === "mist" ? 1 : 0.92,
              transition: "transform 1.4s ease-out",
            }}
          />
          {[
            "M18 68 C62 46, 108 58, 152 38 C178 28, 194 34, 206 40",
            "M10 82 C58 58, 112 72, 160 50 C186 40, 200 46, 212 52",
            "M16 96 C66 72, 120 86, 168 64 C190 54, 202 60, 210 66",
          ].map((d, i) => (
            <path
              key={i}
              d={d}
              stroke="#F3F1E8"
              strokeWidth={1.3 - i * 0.2}
              strokeLinecap="round"
              strokeDasharray="240"
              strokeDashoffset="240"
              opacity={0.95 - i * 0.22}
              style={{
                animation: `drawContour 1.3s ${i * 0.16}s cubic-bezier(0.22,1,0.36,1) forwards`,
              }}
            />
          ))}
        </svg>

        {/* Letter-by-letter wordmark */}
        <div
          className="font-serif text-3xl tracking-[0.42em] text-mist-white sm:text-4xl"
          aria-label="HIRAYA"
        >
          {WORDMARK.map((char, idx) => (
            <span
              key={idx}
              className="inline-block opacity-0"
              style={{
                animation: `letterIn 0.7s ${0.28 + idx * 0.08}s cubic-bezier(0.22,1,0.36,1) forwards`,
              }}
            >
              {char}
            </span>
          ))}
        </div>

        <p className="font-serif text-sm italic tracking-[0.08em] text-fog-gray/90">
          Somewhere above the clouds...
        </p>
      </div>

      <style jsx>{`
        @keyframes drawContour {
          to {
            stroke-dashoffset: 0;
          }
        }
        @keyframes letterIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
