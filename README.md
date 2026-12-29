# HIRAYA — A Taste Above the Clouds

An interactive, cinematic Next.js website for **HIRAYA**, a Filipino destination restaurant nestled above the Banaue Rice Terraces in Ifugao, Philippines.

As the visitor scrolls, a persistent multi-layer landscape transitions seamlessly and reversibly from early morning fog (`05:30 AM`) through sunrise, mountain morning, afternoon, golden hour, sunset, blue hour, and a lantern- and firefly-lit evening (`07:30 PM`).

## Tech Stack

- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v3.4 with custom editorial tokens
- **Typography**: `Cormorant Garamond` (editorial serif) & `Manrope` (UI/body sans) via `next/font/google`
- **Motion & Scroll**: Lenis smooth scrolling + GSAP ScrollTrigger
- **Atmosphere & Particles**: Three.js custom GLSL shaders (sky dome, crepuscular rays, drifting FBM fog, twinkling stars, kitchen smoke, fireflies / golden dust) with CSS gradient fallback when WebGL is unavailable
- **Ambient Audio**: Web Audio API procedural mountain soundscapes (birds/breeze → rustling rice → crickets/hearth crackle), muted by default and crossfaded by scroll position
- **Photography**: Authentic Banaue/Batad Rice Terraces and Filipino dish photography sourced from Wikimedia Commons under open licenses and converted locally to `.webp` with `sharp`

## Local Setup

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

### Re-fetching / Updating Photography

All local assets in `public/images/` and attributions in `ASSET_CREDITS.md` + `src/data/assetCredits.json` were generated using:

```bash
npm run fetch-assets
```

### Production Build

```bash
npm run build
npm run start
```

## Architecture Overview

```text
src/
├── app/
│   ├── icon.svg             # Custom contour & rising sun favicon
│   ├── layout.tsx           # Fonts, SEO & Open Graph metadata
│   ├── globals.css          # Atmosphere CSS vars, paper grain, film grain, animations
│   └── page.tsx             # Full scroll-driven journey composition
├── components/
│   ├── scenery/
│   │   ├── AtmosphereWebGL.tsx  # Custom GLSL sky, rays, fog, stars, smoke, fireflies
│   │   └── SceneryStage.tsx     # Persistent parallax stage with Banaue master photo
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── StorySection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── MenuSection.tsx
│   │   ├── HarvestSection.tsx
│   │   ├── GoldenHourSection.tsx
│   │   ├── SunsetToEveningSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── ReservationSection.tsx
│   │   └── FooterSection.tsx
│   ├── AmbientSound.tsx
│   ├── CustomCursor.tsx
│   ├── HirayaEmblem.tsx
│   ├── Navigation.tsx
│   ├── Preloader.tsx
│   ├── SceneryNavigator.tsx
│   ├── SmoothScrollProvider.tsx
│   └── TimeIndicator.tsx
├── data/
│   ├── assetCredits.json    # Generated Wikimedia Commons attribution records
│   └── menu.ts              # 7 categories, 41 Filipino dishes + HTML menu generator
└── lib/
    ├── scrollStore.ts       # Shared mutable scroll progress store
    └── timeOfDay.ts         # Deterministic 8-phase atmosphere interpolator
```

## Notable Flows & Disclosures

- **Reservation Form**: Clearly labeled as a **demonstration booking flow** — submitting validates inputs and opens a local preview modal without claiming to create a real booking.
- **Downloadable Menu**: Generates and downloads a clean, print-ready `hiraya-menu-banaue.html` file directly in the browser.
- **Reduced Motion & Performance**: Respects `prefers-reduced-motion`, clamps WebGL DPR (`<= 1.5` desktop, `1` mobile), halves particle count on mobile, and pauses WebGL rendering when the browser tab is hidden.

## Asset Attribution

See [ASSET_CREDITS.md](./ASSET_CREDITS.md) for the complete list of Wikimedia Commons authors, titles, licenses, and source URLs.

## Deployment (Vercel)

Included `vercel.json` configures immutable caching headers for `/images/*`. Deploy directly by importing the repository into Vercel and running the default Next.js build (`npm run build`).
