"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { scrollStore } from "@/lib/scrollStore";
import { getAtmosphereState } from "@/lib/timeOfDay";
import { HirayaEmblem } from "./HirayaEmblem";
import { useModalLock } from "@/lib/useModalLock";

const LEFT_LINKS = [
  { label: "Our Story", href: "#our-story" },
  { label: "Experience", href: "#experience" },
  { label: "Menu", href: "#menu" },
];

const RIGHT_LINKS = [
  { label: "Gallery", href: "#gallery" },
  { label: "Visit Us", href: "#visit-us" },
];

export function Navigation() {
  const [isLightInk, setIsLightInk] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useModalLock(mobileOpen, () => setMobileOpen(false));

  useEffect(() => {
    const unsub = scrollStore.subscribe((p) => {
      const s = getAtmosphereState(p);
      setIsLightInk(s.navTheme === "light");
      setScrolled(p > 0.03);
    });
    return () => unsub();
  }, []);

  const handleLink = (href: string) => {
    setMobileOpen(false);
    scrollStore.scrollToTarget(href, { duration: 1.5 });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3.5" : "py-5 sm:py-6"
        } ${
          scrolled
            ? isLightInk
              ? "bg-midnight-forest/35 backdrop-blur-md border-b border-mist-white/10"
              : "bg-mist-white/55 backdrop-blur-md border-b border-midnight-forest/10"
            : "bg-transparent"
        } ${isLightInk ? "text-mist-white" : "text-midnight-forest"}`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:grid lg:grid-cols-3 lg:px-12"
        >
          {/* Left desktop links */}
          <div className="hidden items-center gap-7 lg:flex">
            {LEFT_LINKS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleLink(item.href)}
                className="editorial-link text-[11px] uppercase tracking-[0.2em] transition-opacity hover:opacity-80"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center border border-current/25 transition-colors hover:border-harvest-gold"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>

          {/* Centered wordmark + emblem */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={() => scrollStore.scrollToProgress(0, 1.8)}
              className="group flex flex-col items-center gap-0.5 focus-visible:outline-harvest-gold"
              aria-label="HIRAYA — Return to top"
            >
              <HirayaEmblem className="h-5 w-7 transition-transform duration-500 group-hover:-translate-y-0.5" />
              <span className="font-serif text-lg font-normal tracking-[0.34em] sm:text-xl">
                HIRAYA
              </span>
            </button>
          </div>

          {/* Right desktop links + primary reserve button */}
          <div className="flex items-center justify-end gap-7">
            <div className="hidden items-center gap-7 lg:flex">
              {RIGHT_LINKS.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleLink(item.href)}
                  className="editorial-link text-[11px] uppercase tracking-[0.2em] transition-opacity hover:opacity-80"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => handleLink("#reservation")}
              data-cursor="Reserve"
              className={`border px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] transition-all duration-300 sm:px-5 sm:text-[11px] ${
                isLightInk
                  ? "border-harvest-gold/80 text-lantern-gold hover:bg-harvest-gold hover:text-midnight-forest"
                  : "border-midnight-forest/60 text-midnight-forest hover:bg-midnight-forest hover:text-mist-white"
              }`}
            >
              <span className="hidden sm:inline">Reserve a Table</span>
              <span className="sm:hidden">Reserve</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen mobile drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-midnight-forest px-6 py-7 text-mist-white"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <HirayaEmblem className="h-5 w-7" />
              <span className="font-serif text-xl tracking-[0.3em]">HIRAYA</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center border border-mist-white/25"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col gap-6 py-10">
            {[...LEFT_LINKS, ...RIGHT_LINKS, { label: "Reserve a Table", href: "#reservation" }].map(
              (item, idx) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleLink(item.href)}
                  className="flex items-baseline gap-4 border-b border-mist-white/10 pb-4 text-left"
                >
                  <span className="text-[11px] tracking-[0.2em] text-harvest-gold">
                    0{idx + 1}
                  </span>
                  <span className="font-serif text-3xl font-light tracking-wide">
                    {item.label}
                  </span>
                </button>
              )
            )}
          </div>

          <p className="text-[11px] uppercase tracking-[0.22em] text-fog-gray/75">
            Banaue, Ifugao • Philippines
          </p>
        </div>
      )}
    </>
  );
}
