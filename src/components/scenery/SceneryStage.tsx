"use client";

import React, { useEffect, useRef } from "react";
import { scrollStore } from "@/lib/scrollStore";
import { getAtmosphereState, rgbCss } from "@/lib/timeOfDay";
import { AtmosphereWebGL } from "./AtmosphereWebGL";

const VALLEY_LIGHTS = [
  { x: 18, y: 69, s: 2.3 },
  { x: 24, y: 72, s: 1.9 },
  { x: 31, y: 76, s: 2.2 },
  { x: 39, y: 74, s: 1.8 },
  { x: 46, y: 78, s: 2.4 },
  { x: 54, y: 73, s: 2.0 },
  { x: 61, y: 77, s: 2.1 },
  { x: 28, y: 82, s: 1.7 },
  { x: 52, y: 84, s: 1.9 },
  { x: 68, y: 75, s: 2.0 },
  { x: 83, y: 79, s: 2.0 },
  { x: 14, y: 81, s: 1.8 },
];

const LANTERNS = [
  { x: 132, delay: 0.0 },
  { x: 204, delay: 0.1 },
  { x: 276, delay: 0.2 },
  { x: 348, delay: 0.3 },
  { x: 420, delay: 0.4 },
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
  const pavilionRef = useRef<HTMLDivElement>(null);
  const windowsRef = useRef<SVGGElement>(null);
  const lanternsRef = useRef<SVGGElement>(null);
  const spillRef = useRef<SVGEllipseElement>(null);
  const valleyRef = useRef<HTMLDivElement>(null);
  const foregroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsub = scrollStore.subscribe((p) => {
      const s = getAtmosphereState(p);

      // Update CSS vars for nav & other UI components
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

      // Atmospheric horizon glow behind the ridge peaks
      if (rimGlowRef.current) {
        const glowAlpha = Math.max(0.14, s.sunIntensity * 0.58 + (s.isNight ? 0.18 : 0));
        rimGlowRef.current.style.background = `radial-gradient(ellipse 68% 42% at ${(s.sunX * 100).toFixed(1)}% ${((1 - s.sunY) * 100).toFixed(1)}%, ${rgbCss(s.sunColor, glowAlpha)} 0%, ${rgbCss(s.skyHorizon, glowAlpha * 0.52)} 45%, transparent 78%)`;
      }

      if (terraceWrapRef.current) {
        terraceWrapRef.current.style.transform = `translate3d(0, ${s.cameraShiftY.toFixed(2)}%, 0) scale(${s.cameraScale.toFixed(4)})`;
      }

      if (terraceImgRef.current) {
        terraceImgRef.current.style.filter = `brightness(${s.terraceBrightness.toFixed(3)}) saturate(${s.terraceSaturate.toFixed(3)}) sepia(${s.terraceSepia.toFixed(3)}) contrast(${s.terraceContrast.toFixed(3)}) hue-rotate(${s.terraceHueRotate.toFixed(1)}deg)`;
      }

      // Color grade overlay clipped strictly to the cutout silhouette alpha
      if (tintOverlayRef.current) {
        tintOverlayRef.current.style.background = `linear-gradient(180deg, ${rgbCss(s.skyHorizon, s.terraceWarmAlpha * 0.58)} 0%, ${rgbCss(s.terraceWarmOverlay, s.terraceWarmAlpha)} 55%, ${rgbCss(s.skyZenith, s.isNight ? 0.58 : 0.18)} 100%)`;
      }

      if (mistFrontRef.current) {
        mistFrontRef.current.style.opacity = (s.fogDensity * 0.72).toFixed(3);
        mistFrontRef.current.style.background = `linear-gradient(180deg, transparent 0%, ${rgbCss(s.fogColor, 0.42)} 48%, ${rgbCss(s.fogColor, 0.88)} 100%)`;
        mistFrontRef.current.style.transform = `translate3d(${((p - 0.5) * 6).toFixed(2)}%, 0, 0)`;
      }

      if (birdsRef.current) {
        birdsRef.current.style.opacity = s.birdOpacity.toFixed(3);
        birdsRef.current.style.transform = `translate3d(${(p * 18 - 4).toFixed(2)}%, ${(Math.sin(p * Math.PI * 2) * -2.8).toFixed(2)}%, 0)`;
      }

      // Subtle butterflies visible during warm late morning & afternoon
      if (butterfliesRef.current) {
        const bf = Math.max(0, Math.min(1, s.pollenOpacity * 1.1 - 0.15));
        butterfliesRef.current.style.opacity = bf.toFixed(3);
      }

      if (pavilionRef.current) {
        // Keep the pavilion veiled gently through the morning so the real Batad terraces shine,
        // then emerge prominently from Golden Hour -> Sunset -> Evening
        const prominence = Math.max(
          0,
          Math.min(0.95, (p - 0.5) * 2.4)
        );
        pavilionRef.current.style.opacity = prominence.toFixed(3);
        pavilionRef.current.style.transform = `translate3d(0, ${((1 - p) * 2.2).toFixed(2)}%, 0) scale(${(0.96 + p * 0.08).toFixed(4)})`;
      }

      if (windowsRef.current) {
        windowsRef.current.style.opacity = s.lanternIntensity.toFixed(3);
      }

      if (spillRef.current) {
        spillRef.current.style.opacity = (s.lanternIntensity * 0.48).toFixed(3);
      }

      if (lanternsRef.current) {
        const children = lanternsRef.current.children;
        for (let i = 0; i < children.length; i++) {
          const el = children[i] as HTMLElement | SVGElement;
          const threshold = LANTERNS[i]?.delay ?? 0;
          const lit = Math.max(
            0,
            Math.min(1, (s.lanternIntensity - threshold * 0.65) / 0.35)
          );
          el.style.opacity = lit.toFixed(3);
        }
      }

      if (valleyRef.current) {
        valleyRef.current.style.opacity = s.valleyLights.toFixed(3);
      }

      if (foregroundRef.current) {
        const y = p * -15;
        foregroundRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}%, 0)`;
        foregroundRef.current.style.opacity = s.isNight ? "0.78" : "0.62";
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
        className="fixed inset-x-0 top-[18%] h-28 will-change-transform"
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

      {/* Layer 4: Ridge-exact alpha-masked Batad/Banaue Rice Terraces panorama */}
      <div
        ref={terraceWrapRef}
        className="fixed inset-x-0 -bottom-[5%] h-[96vh] origin-bottom will-change-transform"
      >
        <div className="relative h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={terraceImgRef}
            src="/images/banaue-ridge-cutout.webp"
            alt=""
            className="h-full w-full object-cover object-bottom transition-[filter] duration-150"
          />
          {/* Color temperature & lighting grade overlay masked to the exact terrace ridge */}
          <div
            ref={tintOverlayRef}
            className="absolute inset-0 mix-blend-multiply"
            style={{
              WebkitMaskImage: "url(/images/banaue-ridge-cutout.webp)",
              WebkitMaskSize: "cover",
              WebkitMaskPosition: "center bottom",
              WebkitMaskRepeat: "no-repeat",
              maskImage: "url(/images/banaue-ridge-cutout.webp)",
              maskSize: "cover",
              maskPosition: "center bottom",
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
          className="animate-butterfly absolute left-[22%] top-[62%] h-1.5 w-2.5 rounded-full bg-mist-white/75 shadow-sm"
          style={{ animationDelay: "0s" }}
        />
        <span
          className="animate-butterfly absolute left-[64%] top-[56%] h-1.5 w-2 rounded-full bg-lantern-gold/75 shadow-sm"
          style={{ animationDelay: "2.4s" }}
        />
        <span
          className="animate-butterfly absolute left-[42%] top-[70%] h-1 w-2 rounded-full bg-mist-white/65"
          style={{ animationDelay: "4.8s" }}
        />
      </div>

      {/* Layer 6: Refined Ifugao-inspired hillside timber pavilion with lantern light-spill */}
      <div
        ref={pavilionRef}
        style={{ opacity: 0 }}
        className="fixed bottom-[6%] right-[4%] w-[44vw] max-w-[560px] min-w-[260px] origin-bottom-right will-change-transform"
      >
        <svg viewBox="0 0 540 250" className="h-auto w-full drop-shadow-2xl">
          <defs>
            <radialGradient id="hirayaWindowGlow" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#F8D89C" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#D6A354" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#D6A354" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="hirayaSpill" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F3C77B" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#F3C77B" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="timberRoof" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1d241f" />
              <stop offset="100%" stopColor="#0d1411" />
            </linearGradient>
            <linearGradient id="timberWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#261f1a" />
              <stop offset="100%" stopColor="#141310" />
            </linearGradient>
          </defs>

          {/* Soft golden spill onto the surrounding hillside terrace */}
          <ellipse
            ref={spillRef}
            cx="286"
            cy="210"
            rx="210"
            ry="32"
            fill="url(#hirayaSpill)"
            style={{ opacity: 0.05 }}
          />

          {/* Stone retaining ledge & timber deck foundation */}
          <path d="M26 202 L526 202 L540 250 L0 250 Z" fill="#111b17" opacity="0.96" />
          <rect x="86" y="168" width="400" height="36" fill="#1a1714" />
          <rect x="86" y="168" width="400" height="3" fill="#46372a" opacity="0.7" />

          {/* Vertical bamboo deck railing */}
          <g stroke="#3a2f24" strokeWidth="1.2" opacity="0.75">
            {Array.from({ length: 24 }, (_, i) => (
              <line key={i} x1={96 + i * 16} y1={168} x2={96 + i * 16} y2={184} />
            ))}
          </g>

          {/* Heavy timber stilts resting on stone footings */}
          <g fill="#0f120f">
            {[114, 198, 282, 366, 450].map((x) => (
              <g key={x}>
                <rect x={x} y={182} width="9" height="34" />
                <rect x={x - 3} y={214} width="15" height="6" fill="#2c332e" />
              </g>
            ))}
          </g>

          {/* Main deep-eave timber roof inspired by Ifugao vernacular silhouette */}
          <path
            d="M52 124 L286 38 L520 124 L496 131 L286 56 L76 131 Z"
            fill="url(#timberRoof)"
          />
          <path
            d="M84 124 L286 52 L488 124 L478 168 L94 168 Z"
            fill="url(#timberWall)"
          />
          {/* Subtle wood ridge cresting & rafters */}
          <path d="M236 48 L336 48 L286 28 Z" fill="#131a16" />
          <g stroke="#2c241e" strokeWidth="1" opacity="0.55">
            {[140, 195, 250, 322, 377, 432].map((x) => (
              <line key={x} x1={286} y1={46} x2={x} y2={122} />
            ))}
          </g>

          {/* Warm glowing interior windows, doorway & mullions */}
          <g ref={windowsRef} style={{ opacity: 0.05 }}>
            <ellipse cx="286" cy="146" rx="190" ry="52" fill="url(#hirayaWindowGlow)" opacity="0.5" />
            {[
              { x: 124, w: 56 },
              { x: 196, w: 68 },
              { x: 280, w: 72 },
              { x: 368, w: 64 },
            ].map((win, idx) => (
              <g key={idx}>
                <rect x={win.x} y={128} width={win.w} height={34} fill="#F3C77B" opacity="0.88" />
                <line
                  x1={win.x + win.w / 2}
                  y1={128}
                  x2={win.x + win.w / 2}
                  y2={162}
                  stroke="#2a1f16"
                  strokeWidth="1.6"
                />
                <line
                  x1={win.x}
                  y1={146}
                  x2={win.x + win.w}
                  y2={146}
                  stroke="#2a1f16"
                  strokeWidth="1.2"
                />
              </g>
            ))}
            {/* Warm candlelight rim along open balcony */}
            <rect x="92" y="168" width="388" height="2.5" fill="#F3C77B" opacity="0.45" />
          </g>

          {/* Sequentially illuminated hanging lanterns with subtle sway */}
          <g ref={lanternsRef}>
            {LANTERNS.map((l, i) => (
              <g
                key={i}
                style={{ opacity: 0, animationDelay: `${i * 0.7}s` }}
                className="animate-lantern-sway"
              >
                <line x1={l.x} y1={122} x2={l.x} y2={135} stroke="#D6A354" strokeWidth="0.9" />
                <circle cx={l.x} cy={140} r="14" fill="#F3C77B" opacity="0.24" />
                <rect x={l.x - 3.5} y={135} width="7" height="10" rx="2.2" fill="#F8D89C" />
                <rect x={l.x - 4.2} y={134} width="8.4" height="1.5" fill="#3a2a1d" />
                <rect x={l.x - 4.2} y={145} width="8.4" height="1.5" fill="#3a2a1d" />
              </g>
            ))}
          </g>
        </svg>
      </div>

      {/* Layer 7: Distant warm lights scattered across the valley */}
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
              width: `${pt.s * 2}px`,
              height: `${pt.s * 2}px`,
              boxShadow: "0 0 10px 3px rgba(243, 199, 123, 0.45)",
              opacity: 0.72,
            }}
          />
        ))}
      </div>

      {/* Layer 8: Atmospheric valley mist band */}
      <div
        ref={mistFrontRef}
        className="animate-mist-drift fixed inset-x-[-8%] bottom-0 h-[44vh] will-change-transform"
      />

      {/* Layer 9: Subtle foreground dew-covered rice stalks */}
      <div
        ref={foregroundRef}
        className="fixed inset-x-0 -bottom-[4%] h-[28vh] will-change-transform"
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

      {/* Layer 10: Subtle film grain overlay */}
      <div className="film-grain fixed inset-0 opacity-[0.036]" />
    </div>
  );
}
