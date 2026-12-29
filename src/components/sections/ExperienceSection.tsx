"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PANELS = [
  {
    num: "01",
    title: "The View",
    text: "Open-air dining overlooking endless rice terraces.",
    detail:
      "Every morning begins above the treeline, with cool Cordillera air and unobstructed amphitheaters of water and stone.",
    image: "/images/exp-view.webp",
    alt: "Open panoramic view of the Batad and Banaue rice terraces",
  },
  {
    num: "02",
    title: "The Architecture",
    text: "Natural wood, bamboo, stone, woven details, and contemporary Filipino craftsmanship.",
    detail:
      "Informed by the quiet geometry of traditional Ifugao dwellings, raised lightly to let mist pass beneath the floor.",
    image: "/images/exp-architecture.webp",
    alt: "Natural hillside wooden architecture surrounded by green mountain terraces",
  },
  {
    num: "03",
    title: "The Kitchen",
    text: "Open-fire cooking, traditional preparation methods, and fresh local ingredients.",
    detail:
      "Wood smoke, clay pots, fermented cane vinegar, and heirloom rice come together over slow embers.",
    image: "/images/exp-kitchen.webp",
    alt: "Traditional Filipino open-fire roasting and hearth cooking",
  },
  {
    num: "04",
    title: "The People",
    text: "The warmth of Filipino hospitality and communal dining.",
    detail:
      "Here, plates are meant to pass across the table — inviting lingering stories from first pour to last light.",
    image: "/images/exp-people.webp",
    alt: "Warm communal Filipino dining gathering",
  },
  {
    num: "05",
    title: "The Table",
    text: "Beautifully plated Filipino dishes overlooking the mountains.",
    detail:
      "Familiar regional comforts honored with calm restraint, shaped by the seasons of Ifugao.",
    image: "/images/exp-table.webp",
    alt: "Filipino culinary spread served overlooking mountain scenery",
  },
];

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragState = useRef({ down: false, startX: 0, scrollStart: 0 });

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        const section = sectionRef.current;
        if (!track || !section) return;

        const getDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 96);

        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.9,
            start: "top top",
            end: () => `+=${Math.max(window.innerHeight * 2.2, getDistance())}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${self.progress.toFixed(3)})`;
              }
              setActiveIndex(
                Math.min(
                  PANELS.length - 1,
                  Math.round(self.progress * (PANELS.length - 1))
                )
              );
            },
          },
        });

        // Subtle inner image parallax
        gsap.utils.toArray<HTMLElement>(".exp-img").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -4 },
            {
              xPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: img,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  // Drag scrolling on BOTH mobile (horizontal container) and desktop (mapped to vertical scrollTrigger scrub)
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    setDragging(true);
    dragState.current = {
      down: true,
      startX: e.clientX,
      scrollStart:
        window.innerWidth >= 1024 ? window.scrollY : e.currentTarget.scrollLeft,
    };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.down) return;
    const dx = e.clientX - dragState.current.startX;
    if (window.innerWidth >= 1024) {
      window.scrollTo({ top: dragState.current.scrollStart - dx * 1.45 });
    } else {
      e.currentTarget.scrollLeft = dragState.current.scrollStart - dx;
    }
  };
  const onPointerUp = () => {
    dragState.current.down = false;
    setDragging(false);
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative z-10 flex min-h-screen flex-col justify-center overflow-hidden bg-forest-green/82 py-24 text-mist-white backdrop-blur-[2px] lg:py-0"
    >
      {/* Header row */}
      <div className="mx-auto mb-10 flex w-full max-w-[1440px] flex-col gap-3 px-5 sm:px-8 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:px-14">
        <div>
          <p className="label-eyebrow mb-3 text-lantern-gold/90">
            02 / The Experience
          </p>
          <h2 className="font-serif text-[clamp(2.2rem,4.4vw,3.9rem)] font-light leading-[1.05]">
            A Table in <span className="italic text-lantern-gold">the Mountains.</span>
          </h2>
        </div>

        <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.22em] text-fog-gray/80">
          <span className="tabular-nums text-lantern-gold">
            0{activeIndex + 1} / 0{PANELS.length}
          </span>
          <span className="h-px w-10 bg-mist-white/25" />
          <span className="hidden lg:inline">Scroll to glide</span>
          <span className="lg:hidden">Swipe to explore</span>
        </div>
      </div>

      {/* Horizontal track */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        data-cursor="Drag"
        className={`select-none overflow-x-auto lg:overflow-visible ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-6 px-5 pb-6 sm:px-8 lg:w-max lg:snap-none lg:gap-10 lg:px-14 lg:pb-0"
        >
          {PANELS.map((panel) => (
            <article
              key={panel.num}
              className="group relative flex w-[86vw] shrink-0 snap-center flex-col justify-between overflow-hidden bg-midnight-forest/65 sm:w-[78vw] lg:grid lg:h-[62vh] lg:w-[75vw] lg:grid-cols-12"
            >
              <div className="relative h-[300px] overflow-hidden sm:h-[360px] lg:col-span-8 lg:h-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={panel.image}
                  alt={panel.alt}
                  loading="lazy"
                  className="exp-img h-full w-[110%] max-w-none object-cover transition-transform duration-700 ease-cinema group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-forest/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-midnight-forest/35" />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-4 lg:p-11">
                <span className="font-serif text-[clamp(3.2rem,5.5vw,5.2rem)] font-light leading-none text-harvest-gold/80">
                  {panel.num}
                </span>

                <div className="mt-8 lg:mt-0">
                  <h3 className="font-serif text-3xl font-light text-mist-white sm:text-4xl">
                    {panel.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-lantern-gold/95">
                    {panel.text}
                  </p>
                  <p className="mt-4 text-xs font-light leading-[1.8] text-fog-gray/80 sm:text-[13px]">
                    {panel.detail}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Animated horizontal progress indicator */}
      <div className="mx-auto mt-8 w-full max-w-[1440px] px-5 sm:px-8 lg:mt-10 lg:px-14">
        <div className="h-px w-full bg-mist-white/15">
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-harvest-gold transition-transform duration-150"
            style={{ transform: "scaleX(0.08)" }}
          />
        </div>
      </div>
    </section>
  );
}
