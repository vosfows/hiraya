export type RGB = [number, number, number];

export interface AtmosphereState {
  progress: number;
  clock: string;
  phaseLabel: string;
  phaseId: string;
  isNight: boolean;
  navTheme: "light" | "dark"; // "light" means light text on dark/rich sky; "dark" means dark ink on pale mist/ivory
  skyZenith: RGB;
  skyMid: RGB;
  skyHorizon: RGB;
  sunX: number; // 0..1 viewport X
  sunY: number; // 0..1 viewport Y (0 bottom, 1 top)
  sunColor: RGB;
  sunIntensity: number;
  fogColor: RGB;
  fogDensity: number;
  starOpacity: number;
  birdOpacity: number;
  pollenOpacity: number;
  goldDustOpacity: number;
  lanternIntensity: number;
  fireflyIntensity: number;
  smokeOpacity: number;
  valleyLights: number;
  terraceBrightness: number;
  terraceSaturate: number;
  terraceSepia: number;
  terraceContrast: number;
  terraceHueRotate: number;
  terraceWarmOverlay: RGB;
  terraceWarmAlpha: number;
  cameraScale: number;
  cameraShiftY: number; // percentage
}

interface Keyframe {
  p: number;
  clockMinutes: number; // minutes from midnight (5:30 AM = 330)
  phaseLabel: string;
  phaseId: string;
  navTheme: "light" | "dark";
  skyZenith: RGB;
  skyMid: RGB;
  skyHorizon: RGB;
  sunX: number;
  sunY: number;
  sunColor: RGB;
  sunIntensity: number;
  fogColor: RGB;
  fogDensity: number;
  starOpacity: number;
  birdOpacity: number;
  pollenOpacity: number;
  goldDustOpacity: number;
  lanternIntensity: number;
  fireflyIntensity: number;
  smokeOpacity: number;
  valleyLights: number;
  terraceBrightness: number;
  terraceSaturate: number;
  terraceSepia: number;
  terraceContrast: number;
  terraceHueRotate: number;
  terraceWarmOverlay: RGB;
  terraceWarmAlpha: number;
  cameraScale: number;
  cameraShiftY: number;
}

const KEYFRAMES: Keyframe[] = [
  {
    // 0% - Early Morning / 5:30 AM
    p: 0.0,
    clockMinutes: 330,
    phaseLabel: "Morning Mist",
    phaseId: "morning",
    navTheme: "dark",
    skyZenith: [122, 146, 154],
    skyMid: [189, 202, 196],
    skyHorizon: [243, 237, 224],
    sunX: 0.54,
    sunY: 0.56,
    sunColor: [248, 226, 186],
    sunIntensity: 0.48,
    fogColor: [243, 241, 232],
    fogDensity: 0.84,
    starOpacity: 0.0,
    birdOpacity: 0.85,
    pollenOpacity: 0.1,
    goldDustOpacity: 0.05,
    lanternIntensity: 0.05,
    fireflyIntensity: 0.0,
    smokeOpacity: 0.15,
    valleyLights: 0.0,
    terraceBrightness: 0.94,
    terraceSaturate: 0.68,
    terraceSepia: 0.08,
    terraceContrast: 0.92,
    terraceHueRotate: 0,
    terraceWarmOverlay: [243, 241, 232],
    terraceWarmAlpha: 0.36,
    cameraScale: 1.0,
    cameraShiftY: 0,
  },
  {
    // 15% - Sunrise / 7:00 AM
    p: 0.15,
    clockMinutes: 420,
    phaseLabel: "Sunrise",
    phaseId: "sunrise",
    navTheme: "dark",
    skyZenith: [86, 125, 138],
    skyMid: [180, 196, 178],
    skyHorizon: [242, 211, 162],
    sunX: 0.56,
    sunY: 0.68,
    sunColor: [255, 220, 158],
    sunIntensity: 0.85,
    fogColor: [236, 230, 213],
    fogDensity: 0.56,
    starOpacity: 0.0,
    birdOpacity: 0.95,
    pollenOpacity: 0.35,
    goldDustOpacity: 0.25,
    lanternIntensity: 0.0,
    fireflyIntensity: 0.0,
    smokeOpacity: 0.2,
    valleyLights: 0.0,
    terraceBrightness: 0.98,
    terraceSaturate: 0.92,
    terraceSepia: 0.1,
    terraceContrast: 1.0,
    terraceHueRotate: 0,
    terraceWarmOverlay: [230, 190, 132],
    terraceWarmAlpha: 0.18,
    cameraScale: 1.015,
    cameraShiftY: -0.4,
  },
  {
    // 30% - Late Morning / 10:00 AM
    p: 0.3,
    clockMinutes: 600,
    phaseLabel: "Mountain Morning",
    phaseId: "daytime",
    navTheme: "light",
    skyZenith: [74, 126, 156],
    skyMid: [148, 186, 196],
    skyHorizon: [222, 230, 218],
    sunX: 0.58,
    sunY: 0.80,
    sunColor: [255, 245, 220],
    sunIntensity: 0.72,
    fogColor: [230, 234, 226],
    fogDensity: 0.26,
    starOpacity: 0.0,
    birdOpacity: 0.6,
    pollenOpacity: 0.75,
    goldDustOpacity: 0.1,
    lanternIntensity: 0.0,
    fireflyIntensity: 0.0,
    smokeOpacity: 0.1,
    valleyLights: 0.0,
    terraceBrightness: 1.0,
    terraceSaturate: 1.08,
    terraceSepia: 0.04,
    terraceContrast: 1.04,
    terraceHueRotate: 0,
    terraceWarmOverlay: [114, 134, 74],
    terraceWarmAlpha: 0.08,
    cameraScale: 1.03,
    cameraShiftY: -0.8,
  },
  {
    // 45% - Afternoon / 2:00 PM
    p: 0.45,
    clockMinutes: 840,
    phaseLabel: "Afternoon",
    phaseId: "afternoon",
    navTheme: "dark",
    skyZenith: [92, 136, 158],
    skyMid: [176, 198, 196],
    skyHorizon: [242, 234, 214],
    sunX: 0.48,
    sunY: 0.84,
    sunColor: [255, 238, 196],
    sunIntensity: 0.7,
    fogColor: [236, 232, 218],
    fogDensity: 0.2,
    starOpacity: 0.0,
    birdOpacity: 0.4,
    pollenOpacity: 0.85,
    goldDustOpacity: 0.2,
    lanternIntensity: 0.0,
    fireflyIntensity: 0.0,
    smokeOpacity: 0.12,
    valleyLights: 0.0,
    terraceBrightness: 1.02,
    terraceSaturate: 1.04,
    terraceSepia: 0.08,
    terraceContrast: 1.05,
    terraceHueRotate: -2,
    terraceWarmOverlay: [230, 175, 105],
    terraceWarmAlpha: 0.12,
    cameraScale: 1.04,
    cameraShiftY: -1.1,
  },
  {
    // 60% - Golden Hour / 5:00 PM
    p: 0.6,
    clockMinutes: 1020,
    phaseLabel: "Golden Hour",
    phaseId: "golden",
    navTheme: "light",
    skyZenith: [72, 92, 118],
    skyMid: [198, 148, 92],
    skyHorizon: [238, 178, 102],
    sunX: 0.34,
    sunY: 0.62,
    sunColor: [255, 198, 112],
    sunIntensity: 1.0,
    fogColor: [228, 176, 112],
    fogDensity: 0.34,
    starOpacity: 0.0,
    birdOpacity: 0.9,
    pollenOpacity: 0.3,
    goldDustOpacity: 0.95,
    lanternIntensity: 0.28,
    fireflyIntensity: 0.0,
    smokeOpacity: 0.24,
    valleyLights: 0.16,
    terraceBrightness: 0.96,
    terraceSaturate: 1.18,
    terraceSepia: 0.24,
    terraceContrast: 1.1,
    terraceHueRotate: -6,
    terraceWarmOverlay: [214, 163, 84],
    terraceWarmAlpha: 0.32,
    cameraScale: 1.05,
    cameraShiftY: -1.5,
  },
  {
    // 75% - Sunset / 6:00 PM
    p: 0.75,
    clockMinutes: 1080,
    phaseLabel: "Sunset",
    phaseId: "sunset",
    navTheme: "light",
    skyZenith: [36, 42, 68],
    skyMid: [148, 78, 58],
    skyHorizon: [218, 122, 68],
    sunX: 0.26,
    sunY: 0.48,
    sunColor: [242, 134, 68],
    sunIntensity: 0.85,
    fogColor: [184, 102, 66],
    fogDensity: 0.42,
    starOpacity: 0.18,
    birdOpacity: 0.55,
    pollenOpacity: 0.0,
    goldDustOpacity: 0.75,
    lanternIntensity: 0.62,
    fireflyIntensity: 0.2,
    smokeOpacity: 0.42,
    valleyLights: 0.58,
    terraceBrightness: 0.72,
    terraceSaturate: 1.12,
    terraceSepia: 0.28,
    terraceContrast: 1.16,
    terraceHueRotate: -12,
    terraceWarmOverlay: [184, 102, 66],
    terraceWarmAlpha: 0.4,
    cameraScale: 1.058,
    cameraShiftY: -1.8,
  },
  {
    // 88% - Blue Hour / 6:30 PM
    p: 0.88,
    clockMinutes: 1110,
    phaseLabel: "Blue Hour",
    phaseId: "blue-hour",
    navTheme: "light",
    skyZenith: [14, 24, 44],
    skyMid: [34, 48, 78],
    skyHorizon: [98, 86, 114],
    sunX: 0.22,
    sunY: 0.30,
    sunColor: [188, 122, 104],
    sunIntensity: 0.22,
    fogColor: [38, 52, 74],
    fogDensity: 0.48,
    starOpacity: 0.68,
    birdOpacity: 0.08,
    pollenOpacity: 0.0,
    goldDustOpacity: 0.1,
    lanternIntensity: 0.88,
    fireflyIntensity: 0.72,
    smokeOpacity: 0.6,
    valleyLights: 0.88,
    terraceBrightness: 0.44,
    terraceSaturate: 0.78,
    terraceSepia: 0.12,
    terraceContrast: 1.18,
    terraceHueRotate: 8,
    terraceWarmOverlay: [26, 42, 74],
    terraceWarmAlpha: 0.56,
    cameraScale: 1.064,
    cameraShiftY: -2.0,
  },
  {
    // 95%–100% - Evening / 7:30 PM
    p: 1.0,
    clockMinutes: 1170,
    phaseLabel: "Evening",
    phaseId: "evening",
    navTheme: "light",
    skyZenith: [10, 18, 28],
    skyMid: [16, 28, 44],
    skyHorizon: [26, 40, 48],
    sunX: 0.2,
    sunY: -0.1,
    sunColor: [243, 199, 123],
    sunIntensity: 0.0,
    fogColor: [22, 36, 36],
    fogDensity: 0.56,
    starOpacity: 1.0,
    birdOpacity: 0.0,
    pollenOpacity: 0.0,
    goldDustOpacity: 0.0,
    lanternIntensity: 1.0,
    fireflyIntensity: 1.0,
    smokeOpacity: 0.72,
    valleyLights: 1.0,
    terraceBrightness: 0.28,
    terraceSaturate: 0.65,
    terraceSepia: 0.06,
    terraceContrast: 1.2,
    terraceHueRotate: 10,
    terraceWarmOverlay: [16, 28, 44],
    terraceWarmAlpha: 0.68,
    cameraScale: 1.07,
    cameraShiftY: -2.2,
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgb(a: RGB, b: RGB, t: number): RGB {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
  ];
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function formatClock(totalMinutes: number): string {
  const rounded = Math.round(totalMinutes);
  const hours24 = Math.floor(rounded / 60) % 24;
  const mins = rounded % 60;
  const suffix = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const hh = String(hours12).padStart(2, "0");
  const mm = String(mins).padStart(2, "0");
  return `${hh}:${mm} ${suffix}`;
}

export function rgbCss(rgb: RGB, alpha = 1): string {
  if (alpha >= 1) return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`;
}

export function getAtmosphereState(rawProgress: number): AtmosphereState {
  const p = Math.max(0, Math.min(1, rawProgress));
  let a = KEYFRAMES[0];
  let b = KEYFRAMES[KEYFRAMES.length - 1];

  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    if (p >= KEYFRAMES[i].p && p <= KEYFRAMES[i + 1].p) {
      a = KEYFRAMES[i];
      b = KEYFRAMES[i + 1];
      break;
    }
  }

  const span = Math.max(0.0001, b.p - a.p);
  const t = smoothstep((p - a.p) / span);
  const active = t < 0.5 ? a : b;

  return {
    progress: p,
    clock: formatClock(lerp(a.clockMinutes, b.clockMinutes, t)),
    phaseLabel: active.phaseLabel,
    phaseId: active.phaseId,
    isNight: p >= 0.8,
    navTheme: active.navTheme,
    skyZenith: lerpRgb(a.skyZenith, b.skyZenith, t),
    skyMid: lerpRgb(a.skyMid, b.skyMid, t),
    skyHorizon: lerpRgb(a.skyHorizon, b.skyHorizon, t),
    sunX: lerp(a.sunX, b.sunX, t),
    sunY: lerp(a.sunY, b.sunY, t),
    sunColor: lerpRgb(a.sunColor, b.sunColor, t),
    sunIntensity: lerp(a.sunIntensity, b.sunIntensity, t),
    fogColor: lerpRgb(a.fogColor, b.fogColor, t),
    fogDensity: lerp(a.fogDensity, b.fogDensity, t),
    starOpacity: lerp(a.starOpacity, b.starOpacity, t),
    birdOpacity: lerp(a.birdOpacity, b.birdOpacity, t),
    pollenOpacity: lerp(a.pollenOpacity, b.pollenOpacity, t),
    goldDustOpacity: lerp(a.goldDustOpacity, b.goldDustOpacity, t),
    lanternIntensity: lerp(a.lanternIntensity, b.lanternIntensity, t),
    fireflyIntensity: lerp(a.fireflyIntensity, b.fireflyIntensity, t),
    smokeOpacity: lerp(a.smokeOpacity, b.smokeOpacity, t),
    valleyLights: lerp(a.valleyLights, b.valleyLights, t),
    terraceBrightness: lerp(a.terraceBrightness, b.terraceBrightness, t),
    terraceSaturate: lerp(a.terraceSaturate, b.terraceSaturate, t),
    terraceSepia: lerp(a.terraceSepia, b.terraceSepia, t),
    terraceContrast: lerp(a.terraceContrast, b.terraceContrast, t),
    terraceHueRotate: lerp(a.terraceHueRotate, b.terraceHueRotate, t),
    terraceWarmOverlay: lerpRgb(a.terraceWarmOverlay, b.terraceWarmOverlay, t),
    terraceWarmAlpha: lerp(a.terraceWarmAlpha, b.terraceWarmAlpha, t),
    cameraScale: lerp(a.cameraScale, b.cameraScale, t),
    cameraShiftY: lerp(a.cameraShiftY, b.cameraShiftY, t),
  };
}

export const SCENERY_STOPS = [
  { id: "hero", label: "Morning Mist", clock: "05:30 AM", progress: 0.0 },
  { id: "our-story", label: "Sunrise", clock: "07:00 AM", progress: 0.14 },
  { id: "experience", label: "Mountain Morning", clock: "10:00 AM", progress: 0.28 },
  { id: "menu", label: "Afternoon", clock: "02:00 PM", progress: 0.45 },
  { id: "golden-hour", label: "Golden Hour", clock: "05:00 PM", progress: 0.67 },
  { id: "sunset-evening", label: "Evening", clock: "07:30 PM", progress: 0.88 },
] as const;
