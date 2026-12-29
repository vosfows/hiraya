"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STORY_IMAGES = [
  {
    src: "/images/story-architecture.webp",
    alt: "Wide view of the Banaue Rice Terraces emerging through mountain clouds in Ifugao",
    caption: "Mist above the Banaue valley",
    className: "md:col-span-7 aspect-[16/10]",
  },
  {
    src: "/images/story-farmers.webp",
    alt: "Lush terraced slopes cared for by generations of Ifugao farmers",
    caption: "Tended across generations",
    className: "md:col-span-5 aspect-[4/5] md:mt-20",
  },
  {
    src: "/images/story-mist.webp",
    alt: "Early morning sunlight sweeping across sculpted Banaue Rice Terraces",
    caption: "Dawn over the Cordillera",
    className: "md:col-span-4 aspect-[4/3]",
  },
  {
    src: "/images/story-ingredients.webp",
    alt: "Close-up of unpolished heirloom brown rice grains harvested for the table",
    caption: "Heirloom highland grain",
    className: "md:col-span-4 aspect-[4/5] md:-mt-10",
  },
  {
    src: "/images/story-table.webp",
    alt: "Ifugao elder resting along the ridge overlooking the Banaue Rice Terraces",
    caption: "Living Ifugao heritage",
    className: "md:col-span-4 aspect-[4/3] md:mt-14",
  },
];

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contourRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      // Line-by-line text reveal
      gsap.from(".story-line", {
        y: 36,
        opacity: 0,
        duration: 1.0,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });

      // Organic clip-path image reveals
      gsap.utils.toArray<HTMLElement>(".story-photo").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(14% 0% 14% 0%)", opacity: 0.15 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.25,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              once: true,
            },
          }
        );
      });

      // Contour lines draw as visitors scroll
      if (contourRef.current) {
        const paths = contourRef.current.querySelectorAll("path");
        paths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(p, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              end: "bottom 25%",
              scrub: 1,
            },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="our-story"
      ref={sectionRef}
      className="relative z-10 overflow-hidden bg-gradient-to-b from-mist-white/75 via-[#ebe7da]/78 to-[#dce3d6]/76 px-5 py-28 text-midnight-forest backdrop-blur-[2px] sm:px-8 sm:py-36 lg:px-14"
    >
      {/* Decorative self-drawing terrace contours */}
      <svg
        ref={contourRef}
        viewBox="0 0 1200 600"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-0 h-[420px] w-[780px] opacity-25"
      >
        <path
          d="M120 120 C340 40, 620 170, 920 80 C1050 40, 1140 70, 1200 90"
          stroke="#233D2B"
          strokeWidth="1.2"
        />
        <path
          d="M40 210 C280 120, 590 260, 900 160 C1040 115, 1140 150, 1200 170"
          stroke="#72864A"
          strokeWidth="1.1"
        />
        <path
          d="M0 300 C260 205, 570 350, 880 245 C1030 195, 1130 230, 1200 250"
          stroke="#84977A"
          strokeWidth="1"
        />
      </svg>

      <div className="relative mx-auto max-w-[1380px]">
        {/* Editorial intro */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="story-line label-eyebrow mb-5 text-forest-green/80">
              01 / Our Story
            </p>
            <h2 className="story-line font-serif text-[clamp(2.5rem,5.4vw,4.8rem)] font-light leading-[1.03] text-midnight-forest">
              Where the Mountains
              <br />
              <span className="italic text-forest-green">Meet the Table.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="story-line text-sm font-light leading-[1.85] text-midnight-forest/80 sm:text-base">
              High above the valleys of Banaue, Hiraya brings the warmth of
              Filipino hospitality to a table surrounded by generations of
              living heritage. Each dish celebrates the land, the people, and
              the simple joy of sharing a meal.
            </p>
            <p className="story-line mt-5 font-serif text-lg italic text-forest-green">
              Rooted in tradition. Elevated by nature.
            </p>
          </div>
        </div>

        {/* Asymmetrical photography grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:mt-24 md:grid-cols-12 md:gap-8">
          {STORY_IMAGES.map((img, i) => (
            <figure key={i} className={`group ${img.className}`}>
              <div className="story-photo relative h-full w-full overflow-hidden bg-fog-gray/30">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-cinema group-hover:scale-[1.035]"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-forest-green/75">
                <span>{img.caption}</span>
                <span className="tabular-nums opacity-60">0{i + 1}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
