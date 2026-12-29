"use client";

import React, { useEffect, useRef } from "react";
import { scrollStore } from "@/lib/scrollStore";

const STAGES = [
  {
    num: "01",
    time: "06:00 PM",
    title: "Sunset",
    text: "Amber and rose linger along the ridges as the sun slips behind the Cordillera peaks.",
    range: [0.0, 0.3],
  },
  {
    num: "02",
    time: "06:30 PM",
    title: "Blue Hour",
    text: "First stars emerge across deep slate skies while hanging lanterns awaken one by one.",
    range: [0.24, 0.56],
  },
  {
    num: "03",
    time: "07:30 PM",
    title: "Evening",
    text: "Candlelit tables glow warm against drifting valley mist, fireflies, and wood-smoke silence.",
    range: [0.5, 0.8],
  },
];

export function SunsetToEveningSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRefs = useRef<Array<HTMLDivElement | null>>([]);
  const climaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const local = Math.max(0, Math.min(1, -rect.top / total));

      STAGES.forEach((st, idx) => {
        const node = stageRefs.current[idx];
        if (!node) return;
        const [start, end] = st.range;
        const mid = (start + end) / 2;
        const half = (end - start) / 2;
        const dist = Math.abs(local - mid);
        const alpha =
          idx === 0 && local < start
            ? 1
            : Math.max(0, Math.min(1, 1 - (dist - half * 0.45) / (half * 0.65)));
        const shift = (local - mid) * -60;
        node.style.opacity = alpha.toFixed(3);
        node.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        node.style.pointerEvents = alpha > 0.4 ? "auto" : "none";
      });

      if (climaxRef.current) {
        const c = Math.max(0, Math.min(1, (local - 0.68) / 0.2));
        climaxRef.current.style.opacity = c.toFixed(3);
        climaxRef.current.style.transform = `translate3d(0, ${((1 - c) * 32).toFixed(1)}px, 0)`;
      }
    };

    const unsub = scrollStore.subscribe(onScroll);
    onScroll();
    return () => unsub();
  }, []);

  return (
    <section
      id="sunset-evening"
      ref={sectionRef}
      className="relative z-10 min-h-[260vh]"
      aria-label="Sunset to Evening — The Magic of Hiraya"
    >
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center px-5 text-center sm:px-8">
        {/* Soft vignette for crisp typography against the live transforming sky */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,28,44,0.34)_0%,transparent_70%)]"
        />

        {/* Sequenced 3 stages crossfading seamlessly in place */}
        <div className="relative h-64 w-full max-w-2xl sm:h-72">
          {STAGES.map((stage, idx) => (
            <div
              key={stage.num}
              ref={(el) => {
                stageRefs.current[idx] = el;
              }}
              className="absolute inset-0 flex flex-col items-center justify-center will-change-transform"
              style={{ opacity: idx === 0 ? 1 : 0 }}
            >
              <p className="label-eyebrow mb-4 text-lantern-gold/90">
                {stage.num} / {stage.time}
              </p>
              <h3 className="font-serif text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-none text-mist-white drop-shadow-[0_4px_24px_rgba(10,18,28,0.55)]">
                {stage.title}
              </h3>
              <p className="mt-5 max-w-md text-sm font-light leading-[1.8] text-mist-white/85 sm:text-base">
                {stage.text}
              </p>
            </div>
          ))}
        </div>

        {/* Final Evening poetic climax */}
        <div
          ref={climaxRef}
          className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center will-change-transform"
          style={{ opacity: 0 }}
        >
          <p className="label-eyebrow mb-6 text-lantern-gold/90">
            06 / Nightfall · 07:30 PM
          </p>
          <h2 className="font-serif text-[clamp(2.6rem,6vw,5.4rem)] font-light leading-[1.06] text-lantern-gold drop-shadow-[0_6px_30px_rgba(10,18,28,0.72)]">
            As the mountains fall silent,
            <br />
            <span className="italic text-mist-white">the table comes alive.</span>
          </h2>
        </div>
      </div>
    </section>
  );
}
