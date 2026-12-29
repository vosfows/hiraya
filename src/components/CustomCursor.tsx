"use client";

import React, { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [enabled, setEnabled] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setHasMoved(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>("[data-cursor]");
      if (cursorEl) {
        setLabel(cursorEl.dataset.cursor || "");
      } else if (target?.closest("a, button")) {
        setLabel("hover");
      } else {
        setLabel("");
      }
    };

    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };
    const onEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = "1";
      if (ringRef.current) ringRef.current.style.opacity = "1";
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    rafId = requestAnimationFrame(loop);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const hasText = label !== "" && label !== "hover";
  const isHover = label === "hover";

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[150] transition-opacity duration-200 ${
        hasMoved ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 rounded-full bg-harvest-gold transition-opacity duration-200 ${
          hasText ? "h-0 w-0 opacity-0" : "h-1.5 w-1.5"
        }`}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-300 ease-cinema ${
          hasText
            ? "h-20 w-20 border-lantern-gold/70 bg-midnight-forest/75 text-lantern-gold backdrop-blur-sm"
            : isHover
            ? "h-10 w-10 border-harvest-gold/80 bg-harvest-gold/10"
            : "h-7 w-7 border-mist-white/50 bg-transparent"
        }`}
      >
        {hasText && (
          <span className="text-[10px] font-medium uppercase tracking-[0.2em]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
