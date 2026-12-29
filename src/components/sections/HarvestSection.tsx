"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HARVEST_PILLARS = [
  {
    label: "Heirloom Grain",
    title: "Ifugao Tinawon Rice",
    text: "Cultivated once each year across cool high-altitude terraces, harvested by hand and honored in simple bamboo steaming.",
  },
  {
    label: "Seasonal Harvest",
    title: "Mountain Produce",
    text: "Chayote shoots, wild ginger, highland tomatoes, and citrus sourced as the Cordillera seasons naturally turn.",
  },
  {
    label: "Responsible Sourcing",
    title: "Direct Relationships",
    text: "We work thoughtfully with neighboring growers, favoring seasonal abundance and fair, transparent kitchen practices.",
  },
  {
    label: "Culinary Heritage",
    title: "Wood Fire & Patience",
    text: "Clay pots, hand-ground spices, and open embers preserve the quiet soul of regional Filipino cooking.",
  },
];

export function HarvestSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const grainCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = grainCanvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    const grains = Array.from({ length: 42 }, (_, i) => ({
      x: 0.25 + ((i * 73) % 50) / 100,
      startY: -0.1 - ((i * 19) % 40) / 100,
      speed: 0.7 + ((i * 13) % 10) / 16,
      rot: (i * 0.9) % Math.PI,
      sway: ((i % 7) - 3) * 0.012,
      size: 3 + (i % 3),
    }));

    const drawGrains = (progress: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx2d.clearRect(0, 0, w, h);

      // Falling golden-ivory rice grains synced with scroll
      grains.forEach((g) => {
        const t = Math.max(0, Math.min(1, progress * g.speed));
        const y = (g.startY + t * 0.96) * h;
        const x = (g.x + Math.sin(t * Math.PI * 2) * g.sway) * w;
        if (y < 0 || y > h * 0.78) return;

        ctx2d.save();
        ctx2d.translate(x, y);
        ctx2d.rotate(g.rot + t * 2.2);
        ctx2d.fillStyle = `rgba(243, 232, 200, ${0.45 + 0.4 * (1 - t * 0.4)})`;
        ctx2d.beginPath();
        ctx2d.ellipse(0, 0, g.size * 1.6, g.size * 0.65, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
      });

      // Soft wooden bowl silhouette catching the grains
      const bowlW = w * 0.56;
      const bowlH = h * 0.2;
      const cx = w / 2;
      const rimY = h * 0.72;
      ctx2d.fillStyle = "rgba(62, 41, 27, 0.92)";
      ctx2d.beginPath();
      ctx2d.moveTo(cx - bowlW / 2, rimY);
      ctx2d.quadraticCurveTo(cx, rimY + bowlH * 1.5, cx + bowlW / 2, rimY);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.strokeStyle = "rgba(214, 163, 84, 0.55)";
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.ellipse(cx, rimY, bowlW / 2, 10, 0, 0, Math.PI * 2);
      ctx2d.stroke();

      // Mound of heirloom rice rising slightly with scroll
      const moundH = 14 + progress * 22;
      ctx2d.fillStyle = "rgba(243, 236, 214, 0.9)";
      ctx2d.beginPath();
      ctx2d.moveTo(cx - bowlW * 0.44, rimY);
      ctx2d.quadraticCurveTo(cx, rimY - moundH, cx + bowlW * 0.44, rimY);
      ctx2d.closePath();
      ctx2d.fill();
    };

    drawGrains(0.35);

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top 85%",
      end: "bottom 15%",
      scrub: true,
      onUpdate: (self) => drawGrains(self.progress),
    });

    return () => st.kill();
  }, []);

  return (
    <section
      id="harvest"
      ref={sectionRef}
      className="relative z-10 overflow-hidden bg-gradient-to-b from-[#ede3cf]/82 via-forest-green/68 to-midnight-forest/48 px-5 py-28 text-mist-white backdrop-blur-[1px] sm:px-8 sm:py-36 lg:px-14"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
          {/* Left storytelling */}
          <div className="lg:col-span-6">
            <p className="label-eyebrow mb-5 text-lantern-gold/90">
              04 / Farm to Table · 04:00 PM
            </p>
            <h2 className="font-serif text-[clamp(2.6rem,5.4vw,4.8rem)] font-light leading-[1.03]">
              Every Grain
              <br />
              <span className="italic text-lantern-gold">Has a Story.</span>
            </h2>
            <p className="mt-6 max-w-lg text-sm font-light leading-[1.85] text-fog-gray/90 sm:text-base">
              Before a bowl of steamed rice arrives warm beneath the afternoon
              light, it has weathered mountain fog, monsoon rain, and patient
              tending along stone-walled terraces. We cook with humility for the
              harvest and respect for the hands behind it.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-7 border-t border-mist-white/15 pt-10 sm:grid-cols-2">
              {HARVEST_PILLARS.map((item) => (
                <div key={item.title}>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-harvest-gold">
                    {item.label}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-normal text-mist-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs font-light leading-relaxed text-fog-gray/80">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right centerpiece: photo + scroll-synchronized falling rice grains into wooden bowl */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden bg-midnight-forest/60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/harvest-rice.webp"
                alt="Ifugao heirloom rice terraces warmed by late afternoon sun"
                loading="lazy"
                className="h-full w-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-forest via-midnight-forest/35 to-transparent" />
              <canvas
                ref={grainCanvasRef}
                width={420}
                height={525}
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              />
            </div>

            {/* Subtle growing rice stalk silhouette */}
            <svg
              viewBox="0 0 120 260"
              fill="none"
              aria-hidden="true"
              className="animate-sway pointer-events-none absolute -bottom-6 -right-4 hidden h-52 w-24 opacity-60 sm:block"
            >
              <path
                d="M60 260 Q58 140 24 44"
                stroke="#E6AF69"
                strokeWidth="1.6"
              />
              <path
                d="M60 260 Q72 150 96 58"
                stroke="#D6A354"
                strokeWidth="1.3"
              />
              {[0, 1, 2, 3, 4].map((i) => (
                <ellipse
                  key={i}
                  cx={46 - i * 5}
                  cy={118 - i * 16}
                  rx="7"
                  ry="2.6"
                  transform={`rotate(-32 ${46 - i * 5} ${118 - i * 16})`}
                  fill="#F3C77B"
                />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
