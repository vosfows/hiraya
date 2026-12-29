"use client";

import React, { useEffect, useRef } from "react";
import { scrollStore } from "@/lib/scrollStore";
import { getAtmosphereState, rgbCss } from "@/lib/timeOfDay";
import { AtmosphereWebGL } from "./AtmosphereWebGL";

// Warm lantern & village pinpoint lights aligned to the real Batad valley clusters
const VALLEY_LIGHTS = [
  { x: 10.5, y: 74, s: 2.0 },
  { x: 15.2, y: 77, s: 2.5 },
  { x: 19.8, y: 79, s: 2.2 },
  { x: 24.0, y: 82, s: 1.9 },
  { x: 29.2, y: 84, s: 2.6 },
  { x: 34.8, y: 81, s: 2.1 },
  { x: 40.5, y: 82, s: 1.8 },
  { x: 45.2, y: 79, s: 2.0 },
  { x: 51.8, y: 76, s: 2.3 },
  { x: 67.5, y: 77, s: 2.2 },
  { x: 74.2, y: 73, s: 2.5 },
  { x: 80.5, y: 75, s: 2.2 },
  { x: 86.2, y: 72, s: 1.9 },
  { x: 91.5, y: 76, s: 2.0 },
];

const BIRDS = [
  { d: "M220 44 Q227 36 234 44 Q241 36 248 44", delay: "0s" },
  { d: "M262 32 Q267 27 272 32 Q277 27 282 32", delay: "0.25s" },
  { d: "M310 58 Q316 52 322 58 Q328 52 334 58", delay: "0.55s" },
  { d: "M760 36 Q766 29 772 36 Q778 29 784 36", delay: "0.15s" },
  { d: "M808 50 Q813 45 818 50 Q823 45 828 50", delay: "0.4s" },
];

export function SceneryStage() {
  const rimGlowRef = useRef<HTMLDivElement>(null);
  const terraceWrapRef = useRef<HTMLDivElement>(null);
  const terraceImgRef = useRef<HTMLImageElement>(null);
  const tintOverlayRef = useRef<HTMLDivElement>(null);
  const mistFrontRef = useRef<HTMLDivElement>(null);
  const birdsRef = useRef<HTMLDivElement>(null);
  const butterfliesRef = useRef<HTMLDivElement>(null);
  const valleyRef = useRef<HTMLDivElement>(null);
  const foregroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsub = scrollStore.subscribe((p) => {
      const s = getAtmosphereState(p);

      const root = document.documentElement;
      if (s.navTheme === "dark") {
        root.style.setProperty("--nav-ink", "#101E1B");
        root.style.setProperty("--nav-muted", "rgba(16, 30, 27, 0.72)");
        root.style.setProperty("--nav-border", "rgba(16, 30, 27, 0.16)");
      } else {
        root.style.setProperty("--nav-ink", "#F3F1E8");
        root.style.setProperty("--nav-muted", "rgba(243, 241, 232, 0.78)");
        root.style.setProperty("--nav-border", "rgba(243, 241, 232, 0.22)");
      }

      if (rimGlowRef.current) {
        const glowAlpha = Math.max(
          0.14,
          s.sunIntensity * 0.58 + (s.isNight ? 0.14 : 0)
        );
        rimGlowRef.current.style.background = `radial-gradient(ellipse 68% 44% at ${(s.sunX * 100).toFixed(1)}% ${((1 - s.sunY) * 100).toFixed(1)}%, ${rgbCss(s.sunColor, glowAlpha)} 0%, ${rgbCss(s.skyHorizon, glowAlpha * 0.5)} 45%, transparent 78%)`;
      }

      if (terraceWrapRef.current) {
        terraceWrapRef.current.style.transform = `translate3d(0, ${s.cameraShiftY.toFixed(2)}%, 0) scale(${s.cameraScale.toFixed(4)})`;
      }

      if (terraceImgRef.current) {
        terraceImgRef.current.style.filter = `brightness(${s.terraceBrightness.toFixed(3)}) saturate(${s.terraceSaturate.toFixed(3)}) sepia(${s.terraceSepia.toFixed(3)}) contrast(${s.terraceContrast.toFixed(3)}) hue-rotate(${s.terraceHueRotate.toFixed(1)}deg)`;
      }

      if (tintOverlayRef.current) {
        tintOverlayRef.current.style.background = `linear-gradient(180deg, ${rgbCss(s.skyHorizon, s.terraceWarmAlpha * 0.56)} 0%, ${rgbCss(s.terraceWarmOverlay, s.terraceWarmAlpha)} 55%, ${rgbCss(s.skyZenith, s.isNight ? 0.62 : 0.18)} 100%)`;
      }

      if (mistFrontRef.current) {
        mistFrontRef.current.style.opacity = (s.fogDensity * 0.66).toFixed(3);
        mistFrontRef.current.style.background = `linear-gradient(180deg, transparent 0%, ${rgbCss(s.fogColor, 0.42)} 52%, ${rgbCss(s.fogColor, 0.86)} 100%)`;
        mistFrontRef.current.style.transform = `translate3d(${((p - 0.5) * 5).toFixed(2)}%, 0, 0)`;
      }

      if (birdsRef.current) {
        birdsRef.current.style.opacity = s.birdOpacity.toFixed(3);
        birdsRef.current.style.transform = `translate3d(${(p * 18 - 4).toFixed(2)}%, ${(Math.sin(p * Math.PI * 2) * -2.8).toFixed(2)}%, 0)`;
      }

      if (butterfliesRef.current) {
        const bf = Math.max(0, Math.min(1, s.pollenOpacity * 1.1 - 0.15));
        butterfliesRef.current.style.opacity = bf.toFixed(3);
      }

      if (valleyRef.current) {
        valleyRef.current.style.opacity = s.valleyLights.toFixed(3);
      }

      if (foregroundRef.current) {
        const y = p * -10;
        foregroundRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}%, 0)`;
        foregroundRef.current.style.opacity = s.isNight ? "0.62" : "0.45";
      }
    });

    return () => unsub();
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-midnight-forest"
      aria-hidden="true"
    >
      {/* Layer 1: Live WebGL sky, sun, crepuscular rays, drifting clouds, starfield, smoke & fireflies */}
      <AtmosphereWebGL />

      {/* Layer 2: Soft horizon back-glow rim directly behind the mountain peaks */}
      <div
        ref={rimGlowRef}
        className="fixed inset-0 will-change-[background]"
      />

      {/* Layer 3: Gliding birds with animated wingbeats behind the ridge */}
      <div
        ref={birdsRef}
        className="fixed inset-x-0 top-[14%] h-28 will-change-transform"
      >
        <svg viewBox="0 0 1200 120" className="h-full w-full opacity-70">
          <g fill="none" stroke="#1f2c27" strokeWidth="1.5" strokeLinecap="round">
            {BIRDS.map((b, idx) => (
              <path
                key={idx}
                d={b.d}
                className="animate-wing"
                style={{ animationDelay: b.delay }}
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Layer 4: Ridge-exact alpha-masked Batad/Banaue Rice Terraces kept full-height with peaks inside sky */}
      <div
        ref={terraceWrapRef}
        className="fixed inset-x-0 bottom-0 h-screen origin-bottom will-change-transform"
      >
        <div className="relative h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={terraceImgRef}
            src="/images/banaue-ridge-cutout.webp"
            alt=""
            className="h-full w-full object-cover object-[center_12%] transition-[filter] duration-150"
          />
          <div
            ref={tintOverlayRef}
            className="absolute inset-0 mix-blend-multiply"
            style={{
              WebkitMaskImage: "url(/images/banaue-ridge-cutout.webp)",
              WebkitMaskSize: "cover",
              WebkitMaskPosition: "center 12%",
              WebkitMaskRepeat: "no-repeat",
              maskImage: "url(/images/banaue-ridge-cutout.webp)",
              maskSize: "cover",
              maskPosition: "center 12%",
              maskRepeat: "no-repeat",
            }}
          />
        </div>
      </div>

      {/* Layer 5: Subtle daytime butterflies drifting across terraces */}
      <div
        ref={butterfliesRef}
        className="fixed inset-0 will-change-opacity"
        style={{ opacity: 0 }}
      >
        <span
          className="animate-butterfly absolute left-[22%] top-[64%] h-1.5 w-2.5 rounded-full bg-mist-white/75 shadow-sm"
          style={{ animationDelay: "0s" }}
        />
        <span
          className="animate-butterfly absolute left-[64%] top-[59%] h-1.5 w-2 rounded-full bg-lantern-gold/75 shadow-sm"
          style={{ animationDelay: "2.4s" }}
        />
        <span
          className="animate-butterfly absolute left-[42%] top-[72%] h-1 w-2 rounded-full bg-mist-white/65"
          style={{ animationDelay: "4.8s" }}
        />
      </div>

      {/* Layer 6: Warm glowing lantern pinpoints illuminating the real Batad valley houses at dusk */}
      <div
        ref={valleyRef}
        className="fixed inset-0 will-change-opacity"
        style={{ opacity: 0 }}
      >
        {VALLEY_LIGHTS.map((pt, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-lantern-gold"
            style={{
              left: `${pt.x}%`,
              top: `${pt.y}%`,
              width: `${pt.s * 2.1}px`,
              height: `${pt.s * 2.1}px`,
              boxShadow:
                "0 0 12px 4px rgba(243, 199, 123, 0.55), 0 0 28px 8px rgba(214, 163, 84, 0.25)",
              opacity: 0.85,
            }}
          />
        ))}
      </div>

      {/* Layer 7: Atmospheric valley mist band */}
      <div
        ref={mistFrontRef}
        className="animate-mist-drift fixed inset-x-[-8%] bottom-0 h-[38vh] will-change-transform"
      />

      {/* Layer 8: Subtle foreground rice stalks */}
      <div
        ref={foregroundRef}
        className="fixed inset-x-0 -bottom-[4%] h-[24vh] will-change-transform"
      >
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full opacity-55"
        >
          <g stroke="#13221a" fill="none" strokeLinecap="round">
            <path d="M40 320 Q58 190 120 120" strokeWidth="3.5" className="animate-sway" />
            <path d="M88 320 Q92 210 154 148" strokeWidth="2.5" />
            <path d="M132 320 Q118 220 84 162" strokeWidth="2.2" />
            <path d="M1380 320 Q1362 185 1298 112" strokeWidth="3.5" className="animate-sway" />
            <path d="M1326 320 Q1322 208 1256 146" strokeWidth="2.5" />
            <path d="M1268 320 Q1292 215 1330 152" strokeWidth="2.1" />
          </g>
        </svg>
      </div>

      {/* Layer 9: Subtle film grain overlay */}
      <div className="film-grain fixed inset-0 opacity-[0.032]" />
    </div>
  );
}
