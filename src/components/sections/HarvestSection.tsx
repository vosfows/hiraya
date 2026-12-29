"use client";

import React from "react";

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
  return (
    <section
      id="harvest"
      className="relative z-10 overflow-hidden bg-[#16271f] px-5 py-28 text-mist-white sm:px-8 sm:py-32 lg:px-14 lg:pr-20"
    >
      <div className="mx-auto max-w-[1340px]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
          {/* Left storytelling */}
          <div className="lg:col-span-6">
            <p className="label-eyebrow mb-5 text-lantern-gold">
              04 / Farm to Table · 04:00 PM
            </p>
            <h2 className="font-serif text-[clamp(2.6rem,5.2vw,4.6rem)] font-light leading-[1.03]">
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

            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-mist-white/15 pt-10 sm:grid-cols-2">
              {HARVEST_PILLARS.map((item) => (
                <div key={item.title}>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-harvest-gold">
                    {item.label}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-normal text-mist-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs font-light leading-[1.75] text-fog-gray/85">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right clean editorial dual-frame photo composition */}
          <div className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-midnight-forest">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/harvest-rice.webp"
                alt="Farmer harvesting golden heirloom rice along the Banaue terraces"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="relative -mt-16 ml-auto mr-4 flex w-48 flex-col border border-mist-white/15 bg-midnight-forest p-2 shadow-2xl sm:-mt-20 sm:mr-6 sm:w-56">
              <div className="aspect-square w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/story-ingredients.webp"
                  alt="Unpolished Ifugao heirloom rice grains"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="pt-2 pb-0.5 text-center text-[10px] uppercase tracking-[0.18em] text-lantern-gold/90">
                Heirloom Harvest
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
