"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Minus, Plus, X } from "lucide-react";
import { useModalLock } from "@/lib/useModalLock";

const TIME_SLOTS = [
  "07:00 AM",
  "10:00 AM",
  "12:30 PM",
  "03:00 PM",
  "05:00 PM",
  "06:30 PM",
  "07:30 PM",
];

const DINING_PREFERENCES = [
  { id: "terrace", label: "Terrace Dining", desc: "Open-air mountain edge" },
  { id: "indoor", label: "Indoor Dining", desc: "Warm timber pavilion" },
  { id: "sunset", label: "Sunset Dining", desc: "Golden hour viewing deck" },
  { id: "private", label: "Private Dining", desc: "Intimate alcove for groups" },
];

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  preference: string;
  requests: string;
}

export function ReservationSection() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    date: "",
    time: "05:00 PM",
    guests: 2,
    preference: "sunset",
    requests: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<FormState | null>(null);
  useModalLock(Boolean(confirmed), () => setConfirmed(null));

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) next.phone = "Please provide a contact number.";
    if (!form.date) next.date = "Please choose a preferred date.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setConfirmed({ ...form });
    }, 900);
  };

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <section
      id="reservation"
      className="relative z-10 px-5 py-28 text-mist-white sm:px-8 sm:py-36 lg:px-14"
    >
      <div className="mx-auto max-w-[1160px] border border-mist-white/15 bg-midnight-forest/82 p-7 backdrop-blur-md sm:p-12 lg:p-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Editorial lead */}
          <div className="lg:col-span-5">
            <p className="label-eyebrow mb-4 text-lantern-gold">
              08 / Reservations
            </p>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.2rem)] font-light leading-[1.04]">
              Your Table
              <br />
              <span className="italic text-lantern-gold">Awaits.</span>
            </h2>
            <p className="mt-5 text-sm font-light leading-[1.85] text-fog-gray/85">
              Gather your favorite people and discover an evening shaped by
              Filipino flavors, mountain air, and the quiet beauty of Banaue.
            </p>

            <div className="mt-10 border-t border-mist-white/15 pt-7 text-xs leading-relaxed text-fog-gray/75">
              <p className="uppercase tracking-[0.2em] text-harvest-gold">
                Demonstration Booking Flow
              </p>
              <p className="mt-2">
                This website runs without a live booking backend. Submitting the
                form previews your reservation request summary locally — no
                actual table is booked or payment charged.
              </p>
            </div>
          </div>

          {/* Interactive form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="res-name"
                  className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-fog-gray/85"
                >
                  Full Name *
                </label>
                <input
                  id="res-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Maria Clara Santos"
                  className="w-full border border-mist-white/20 bg-transparent px-4 py-3 text-sm text-mist-white placeholder:text-fog-gray/40 focus:border-harvest-gold focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-warm-amber">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="res-email"
                  className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-fog-gray/85"
                >
                  Email Address *
                </label>
                <input
                  id="res-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="guest@hiraya.example"
                  className="w-full border border-mist-white/20 bg-transparent px-4 py-3 text-sm text-mist-white placeholder:text-fog-gray/40 focus:border-harvest-gold focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-warm-amber">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="res-phone"
                  className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-fog-gray/85"
                >
                  Contact Number *
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+63 900 000 0000"
                  className="w-full border border-mist-white/20 bg-transparent px-4 py-3 text-sm text-mist-white placeholder:text-fog-gray/40 focus:border-harvest-gold focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-warm-amber">{errors.phone}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="res-date"
                  className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-fog-gray/85"
                >
                  Reservation Date *
                </label>
                <input
                  id="res-date"
                  type="date"
                  min={todayStr}
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full border border-mist-white/20 bg-midnight-forest/60 px-4 py-3 text-sm text-mist-white focus:border-harvest-gold focus:outline-none"
                />
                {errors.date && (
                  <p className="mt-1.5 text-xs text-warm-amber">{errors.date}</p>
                )}
              </div>
            </div>

            {/* Preferred Time pills */}
            <div>
              <span className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-fog-gray/85">
                Preferred Time
              </span>
              <div className="flex flex-wrap gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setForm({ ...form, time: slot })}
                    className={`border px-3.5 py-2 text-xs tabular-nums transition-colors ${
                      form.time === slot
                        ? "border-harvest-gold bg-harvest-gold text-midnight-forest"
                        : "border-mist-white/20 text-mist-white/80 hover:border-harvest-gold"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Guest Counter & Dining Preference */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
              <div className="sm:col-span-4">
                <span className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-fog-gray/85">
                  Number of Guests
                </span>
                <div className="flex items-center justify-between border border-mist-white/20 px-3 py-2">
                  <button
                    type="button"
                    onClick={() =>
                      setForm({ ...form, guests: Math.max(1, form.guests - 1) })
                    }
                    aria-label="Decrease guests"
                    className="flex h-8 w-8 items-center justify-center hover:text-lantern-gold"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-serif text-xl tabular-nums">
                    {form.guests}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({ ...form, guests: Math.min(14, form.guests + 1) })
                    }
                    aria-label="Increase guests"
                    className="flex h-8 w-8 items-center justify-center hover:text-lantern-gold"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="sm:col-span-8">
                <span className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-fog-gray/85">
                  Dining Preference
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {DINING_PREFERENCES.map((pref) => (
                    <button
                      key={pref.id}
                      type="button"
                      onClick={() => setForm({ ...form, preference: pref.id })}
                      className={`border px-3 py-2 text-left transition-colors ${
                        form.preference === pref.id
                          ? "border-harvest-gold bg-harvest-gold/15 text-lantern-gold"
                          : "border-mist-white/20 text-mist-white/80 hover:border-mist-white/45"
                      }`}
                    >
                      <span className="block text-xs font-medium">
                        {pref.label}
                      </span>
                      <span className="block text-[10px] opacity-70">
                        {pref.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="res-requests"
                className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-fog-gray/85"
              >
                Special Requests
              </label>
              <textarea
                id="res-requests"
                rows={3}
                value={form.requests}
                onChange={(e) => setForm({ ...form, requests: e.target.value })}
                placeholder="Dietary notes, celebration details, or seating wishes..."
                className="w-full border border-mist-white/20 bg-transparent px-4 py-3 text-sm text-mist-white placeholder:text-fog-gray/40 focus:border-harvest-gold focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              data-cursor="Reserve"
              className="flex w-full items-center justify-center gap-3 bg-harvest-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-midnight-forest transition-all duration-300 hover:bg-lantern-gold disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Preparing Request Preview...
                </>
              ) : (
                "Preview Reservation Request"
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Accessible Demo Confirmation Modal */}
      {confirmed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="res-modal-title"
          className="fixed inset-0 z-[140] flex items-center justify-center bg-midnight-forest/85 p-5 backdrop-blur-sm"
          onClick={() => setConfirmed(null)}
        >
          <div
            className="relative w-full max-w-lg border border-harvest-gold/40 bg-midnight-forest p-8 text-mist-white sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setConfirmed(null)}
              aria-label="Close confirmation preview"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-mist-white/20 hover:border-harvest-gold"
            >
              <X className="h-4 w-4" />
            </button>

            <CheckCircle2 className="h-8 w-8 text-harvest-gold" />
            <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-lantern-gold">
              Demonstration Flow — Request Preview Only
            </p>
            <h3
              id="res-modal-title"
              className="mt-2 font-serif text-3xl font-light"
            >
              Salamat, {confirmed.fullName.split(" ")[0]}.
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-fog-gray/80">
              No live booking was created. This preview confirms how your table
              request would appear when connected to a restaurant reservation
              system.
            </p>

            <dl className="mt-6 space-y-2 border-y border-mist-white/15 py-4 text-xs">
              <div className="flex justify-between">
                <dt className="text-fog-gray/70">Date & Time</dt>
                <dd className="tabular-nums text-mist-white">
                  {confirmed.date} · {confirmed.time}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-fog-gray/70">Guests</dt>
                <dd className="tabular-nums text-mist-white">
                  {confirmed.guests} {confirmed.guests === 1 ? "Guest" : "Guests"}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-fog-gray/70">Setting</dt>
                <dd className="text-mist-white capitalize">
                  {confirmed.preference} Dining
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-fog-gray/70">Email</dt>
                <dd className="text-mist-white">{confirmed.email}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => setConfirmed(null)}
              className="mt-6 w-full border border-harvest-gold/70 py-3 text-[11px] uppercase tracking-[0.22em] text-lantern-gold transition-colors hover:bg-harvest-gold hover:text-midnight-forest"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
