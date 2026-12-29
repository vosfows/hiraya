"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollStore } from "@/lib/scrollStore";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const recomputeBounds = () => {
      ScrollTrigger.refresh();
      scrollStore.updateSectionBounds();
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const p = scrollStore.computeNarrativeProgress(y);
      scrollStore.set(p, 0);
      document.documentElement.style.setProperty(
        "--scroll-progress",
        p.toFixed(4)
      );
    };

    const updateProgress = (velocity = 0) => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const p = scrollStore.computeNarrativeProgress(y);
      scrollStore.set(p, velocity);
      document.documentElement.style.setProperty(
        "--scroll-progress",
        p.toFixed(4)
      );
    };

    // Recalculate after layout settles (pins, lazy images, fonts)
    const timers = [
      window.setTimeout(recomputeBounds, 250),
      window.setTimeout(recomputeBounds, 1100),
    ];
    if (document.fonts) {
      document.fonts.ready.then(recomputeBounds);
    }
    window.addEventListener("load", recomputeBounds, { once: true });

    if (prefersReduced) {
      const onNativeScroll = () => updateProgress(0);
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      window.addEventListener("resize", recomputeBounds, { passive: true });
      recomputeBounds();
      return () => {
        timers.forEach((t) => window.clearTimeout(t));
        window.removeEventListener("scroll", onNativeScroll);
        window.removeEventListener("resize", recomputeBounds);
      };
    }

    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
      infinite: false,
    });

    scrollStore.setLenis(lenis);

    lenis.on("scroll", (e: { velocity: number }) => {
      ScrollTrigger.update();
      updateProgress(e.velocity || 0);
    });

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    window.addEventListener("resize", recomputeBounds, { passive: true });

    // Initial sync
    recomputeBounds();

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("load", recomputeBounds);
      window.removeEventListener("resize", recomputeBounds);
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      scrollStore.setLenis(null);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return <>{children}</>;
}
