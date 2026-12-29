import type Lenis from "lenis";

type Listener = (progress: number, velocity: number) => void;

export interface SectionAnchor {
  id: string;
  progress: number;
  y?: number;
}

const DEFAULT_ANCHORS: SectionAnchor[] = [
  { id: "hero", progress: 0.0 },
  { id: "our-story", progress: 0.15 },
  { id: "experience", progress: 0.30 },
  { id: "menu", progress: 0.45 },
  { id: "harvest", progress: 0.54 },
  { id: "golden-hour", progress: 0.60 },
  { id: "sunset-evening", progress: 0.75 },
  { id: "gallery", progress: 0.94 },
  { id: "reservation", progress: 0.97 },
  { id: "visit-us", progress: 1.0 },
];

class ScrollStore {
  progress = 0;
  velocity = 0;
  lenis: Lenis | null = null;
  private listeners = new Set<Listener>();
  private anchors: Array<{ id: string; progress: number; y: number }> = [];

  set(progress: number, velocity = 0) {
    const clamped = Math.max(0, Math.min(1, progress));
    this.progress = clamped;
    this.velocity = velocity;
    for (const fn of this.listeners) {
      fn(clamped, velocity);
    }
  }

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    fn(this.progress, this.velocity);
    return () => {
      this.listeners.delete(fn);
    };
  }

  setLenis(lenis: Lenis | null) {
    this.lenis = lenis;
  }

  updateSectionBounds() {
    if (typeof document === "undefined" || typeof window === "undefined") return;
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const computed: Array<{ id: string; progress: number; y: number }> = [];

    for (const anchor of DEFAULT_ANCHORS) {
      const el = document.getElementById(anchor.id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const top = Math.max(0, Math.min(maxScroll, rect.top + (window.scrollY || 0)));
      computed.push({ id: anchor.id, progress: anchor.progress, y: top });
    }

    // Ensure monotonically increasing y positions
    computed.sort((a, b) => a.progress - b.progress);
    for (let i = 1; i < computed.length; i++) {
      if (computed[i].y <= computed[i - 1].y) {
        computed[i].y = computed[i - 1].y + 1;
      }
    }

    // Guarantee endpoints cover 0 -> maxScroll
    if (computed.length >= 2) {
      computed[0].y = 0;
      computed[computed.length - 1].y = maxScroll;
    }

    this.anchors = computed;
  }

  computeNarrativeProgress(scrollY: number): number {
    if (typeof document === "undefined" || typeof window === "undefined") return 0;
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const y = Math.max(0, Math.min(maxScroll, scrollY));

    if (this.anchors.length < 2) {
      return y / maxScroll;
    }

    for (let i = 0; i < this.anchors.length - 1; i++) {
      const a = this.anchors[i];
      const b = this.anchors[i + 1];
      if (y >= a.y && y <= b.y) {
        const span = Math.max(1, b.y - a.y);
        const t = (y - a.y) / span;
        return a.progress + (b.progress - a.progress) * t;
      }
    }
    return y >= maxScroll ? 1 : 0;
  }

  scrollToTarget(target: string | number, options?: { duration?: number }) {
    const duration = options?.duration ?? 1.8;
    if (this.lenis) {
      this.lenis.scrollTo(target, {
        duration,
        easing: (t: number) => 1 - Math.pow(1 - t, 3.2),
      });
    } else if (typeof window !== "undefined") {
      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "smooth" });
      } else {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  scrollToProgress(fraction: number, duration = 2.0) {
    if (typeof document === "undefined") return;
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const targetP = Math.max(0, Math.min(1, fraction));
    let y = Math.round(targetP * maxScroll);
    if (this.anchors.length >= 2) {
      for (let i = 0; i < this.anchors.length - 1; i++) {
        const a = this.anchors[i];
        const b = this.anchors[i + 1];
        if (targetP >= a.progress && targetP <= b.progress) {
          const span = Math.max(0.0001, b.progress - a.progress);
          const t = (targetP - a.progress) / span;
          y = Math.round(a.y + (b.y - a.y) * t);
          break;
        }
      }
    }
    this.scrollToTarget(y, { duration });
  }
}

export const scrollStore = new ScrollStore();
