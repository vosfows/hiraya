"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { scrollStore } from "@/lib/scrollStore";
import { getAtmosphereState } from "@/lib/timeOfDay";

interface AudioGraph {
  ctx: AudioContext;
  master: GainNode;
  morningGain: GainNode;
  afternoonGain: GainNode;
  eveningGain: GainNode;
  birdTimer: number;
  cricketTimer: number;
  fireTimer: number;
  morningEl: HTMLAudioElement | null;
}

function createNoiseBuffer(ctx: AudioContext, seconds = 4) {
  const rate = ctx.sampleRate;
  const length = rate * seconds;
  const buffer = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.028 * white) / 1.028;
      lastOut = data[i];
      data[i] *= 2.6;
    }
  }
  return buffer;
}

export function AmbientSound() {
  const [enabled, setEnabled] = useState(false);
  const [isLightInk, setIsLightInk] = useState(false);
  const graphRef = useRef<AudioGraph | null>(null);

  useEffect(() => {
    const unsub = scrollStore.subscribe((p) => {
      const s = getAtmosphereState(p);
      setIsLightInk(s.navTheme === "light");
      const g = graphRef.current;
      if (!g) return;

      const now = g.ctx.currentTime;
      const morning = Math.max(0, 1 - p / 0.44);
      const afternoon =
        p < 0.2 ? 0 : p < 0.5 ? (p - 0.2) / 0.3 : Math.max(0, 1 - (p - 0.5) / 0.32);
      const evening = Math.max(0, (p - 0.56) / 0.44);

      g.morningGain.gain.setTargetAtTime(morning * 0.5, now, 0.28);
      g.afternoonGain.gain.setTargetAtTime(afternoon * 0.4, now, 0.28);
      g.eveningGain.gain.setTargetAtTime(evening * 0.62, now, 0.28);

      if (g.morningEl) {
        g.morningEl.volume = Math.max(0, Math.min(0.45, morning * 0.45));
      }
    });
    return () => unsub();
  }, []);

  const stopAudio = () => {
    const g = graphRef.current;
    if (!g) return;
    window.clearInterval(g.birdTimer);
    window.clearInterval(g.cricketTimer);
    window.clearInterval(g.fireTimer);
    if (g.morningEl) {
      g.morningEl.pause();
      g.morningEl.currentTime = 0;
    }
    g.master.gain.setTargetAtTime(0, g.ctx.currentTime, 0.2);
    setTimeout(() => {
      g.ctx.close().catch(() => {});
    }, 350);
    graphRef.current = null;
  };

  useEffect(() => {
    return () => stopAudio();
  }, []);

  const startAudio = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.value = 0.001;
    master.connect(ctx.destination);

    const morningGain = ctx.createGain();
    const afternoonGain = ctx.createGain();
    const eveningGain = ctx.createGain();
    morningGain.gain.value = 0.45;
    afternoonGain.gain.value = 0.0;
    eveningGain.gain.value = 0.0;
    morningGain.connect(master);
    afternoonGain.connect(master);
    eveningGain.connect(master);

    // Optional real CC0 field recording for morning birdsong (gracefully falls back to Web Audio synth)
    let morningEl: HTMLAudioElement | null = null;
    try {
      morningEl = new Audio("/audio/morning.ogg");
      morningEl.loop = true;
      morningEl.volume = 0.35;
      morningEl.play().catch(() => {
        morningEl = null;
      });
    } catch {
      morningEl = null;
    }

    const noiseBuffer = createNoiseBuffer(ctx, 4);

    // Stereo mountain breeze & valley water
    const breezeSrc = ctx.createBufferSource();
    breezeSrc.buffer = noiseBuffer;
    breezeSrc.loop = true;
    const breezeFilter = ctx.createBiquadFilter();
    breezeFilter.type = "bandpass";
    breezeFilter.frequency.value = 390;
    breezeFilter.Q.value = 0.65;
    breezeSrc.connect(breezeFilter).connect(morningGain);
    breezeSrc.start();

    // Afternoon rustling rice plants
    const riceSrc = ctx.createBufferSource();
    riceSrc.buffer = noiseBuffer;
    riceSrc.loop = true;
    const riceFilter = ctx.createBiquadFilter();
    riceFilter.type = "highpass";
    riceFilter.frequency.value = 1280;
    const riceTrim = ctx.createGain();
    riceTrim.gain.value = 0.28;
    riceSrc.connect(riceFilter).connect(riceTrim).connect(afternoonGain);
    riceSrc.start();

    // Evening night breeze
    const nightSrc = ctx.createBufferSource();
    nightSrc.buffer = noiseBuffer;
    nightSrc.loop = true;
    const nightFilter = ctx.createBiquadFilter();
    nightFilter.type = "lowpass";
    nightFilter.frequency.value = 310;
    nightSrc.connect(nightFilter).connect(eveningGain);
    nightSrc.start();

    // Gentle distant morning birdsong phrase fallback
    const birdTimer = window.setInterval(() => {
      if (morningEl || Math.random() > 0.5) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const base = 2150 + Math.random() * 900;
      osc.type = "sine";
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(base * 1.24, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(base * 0.94, now + 0.2);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.025, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      osc.connect(gain).connect(morningGain);
      osc.start(now);
      osc.stop(now + 0.24);
    }, 2600);

    // Stereo evening crickets
    const cricketTimer = window.setInterval(() => {
      if (Math.random() > 0.72) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (panner) panner.pan.value = Math.random() * 1.4 - 0.7;
      osc.type = "triangle";
      osc.frequency.setValueAtTime(3950 + Math.random() * 350, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.011, now + 0.028);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      if (panner) {
        osc.connect(gain).connect(panner).connect(eveningGain);
      } else {
        osc.connect(gain).connect(eveningGain);
      }
      osc.start(now);
      osc.stop(now + 0.18);
    }, 900);

    // Subtle hearth fire crackle at night
    const fireTimer = window.setInterval(() => {
      if (Math.random() > 0.65) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(140 + Math.random() * 160, now);
      gain.gain.setValueAtTime(0.016, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
      osc.connect(gain).connect(eveningGain);
      osc.start(now);
      osc.stop(now + 0.04);
    }, 650);

    master.gain.setTargetAtTime(0.32, ctx.currentTime, 0.45);

    graphRef.current = {
      ctx,
      master,
      morningGain,
      afternoonGain,
      eveningGain,
      birdTimer,
      cricketTimer,
      fireTimer,
      morningEl,
    };

    scrollStore.set(scrollStore.progress, scrollStore.velocity);
  };

  const toggle = () => {
    if (enabled) {
      stopAudio();
      setEnabled(false);
    } else {
      startAudio();
      setEnabled(true);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Mute ambient mountain sound" : "Enable ambient mountain sound"}
      className={`fixed bottom-4 right-4 z-40 flex items-center gap-2 border px-2.5 py-1.5 backdrop-blur-sm transition-colors duration-500 sm:bottom-6 sm:right-7 sm:px-3 ${
        isLightInk
          ? "border-mist-white/20 bg-midnight-forest/45 text-mist-white hover:border-harvest-gold"
          : "border-midnight-forest/15 bg-mist-white/65 text-midnight-forest hover:border-harvest-gold"
      }`}
    >
      {enabled ? (
        <Volume2 className="h-3.5 w-3.5 text-harvest-gold" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 opacity-70" />
      )}
      <span className="hidden text-[10px] uppercase tracking-[0.2em] sm:inline">
        {enabled ? "Sound On" : "Sound Off"}
      </span>
    </button>
  );
}
