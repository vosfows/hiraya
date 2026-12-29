"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollStore";
import { getAtmosphereState } from "@/lib/timeOfDay";

const SKY_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const SKY_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec3 uSkyZenith;
  uniform vec3 uSkyMid;
  uniform vec3 uSkyHorizon;
  uniform vec2 uSunPos;
  uniform vec3 uSunColor;
  uniform float uSunIntensity;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uStarOpacity;
  uniform float uSmokeOpacity;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(1.0, uResolution.y);

    // Three-stop vertical sky gradient
    vec3 sky;
    if (uv.y < 0.5) {
      sky = mix(uSkyHorizon, uSkyMid, smoothstep(0.0, 0.5, uv.y));
    } else {
      sky = mix(uSkyMid, uSkyZenith, smoothstep(0.5, 1.0, uv.y));
    }

    // Soft layered clouds drifting slowly across the sky
    vec2 cloudUv = vec2(uv.x * aspect * 1.4 + uTime * 0.012, uv.y * 2.8);
    float c = fbm(cloudUv);
    float cloudMask = smoothstep(0.46, 0.82, c) * smoothstep(0.18, 0.68, uv.y) * smoothstep(0.98, 0.65, uv.y);
    vec3 cloudCol = mix(uSkyHorizon, uSunColor, clamp(uSunIntensity * 0.65, 0.0, 0.7));
    sky = mix(sky, cloudCol, cloudMask * (0.28 + 0.14 * (1.0 - uStarOpacity)));

    // Sun glow + subtle crepuscular rays
    vec2 d = (uv - uSunPos) * vec2(aspect, 1.0);
    float dist = length(d);
    float core = exp(-dist * 22.0) * 0.95;
    float halo = exp(-dist * 4.5) * 0.52;
    float wide = exp(-dist * 1.7) * 0.25;

    float angle = atan(d.y, d.x);
    float rays = pow(max(0.0, sin(angle * 7.0 + uTime * 0.08) * 0.5 + 0.5), 4.0);
    rays *= exp(-dist * 2.6) * smoothstep(0.02, 0.35, dist) * 0.22;

    sky += uSunColor * (core + halo + wide + rays) * uSunIntensity;

    // Subtle procedural starfield during Blue Hour & Evening
    if (uStarOpacity > 0.01 && uv.y > 0.32) {
      vec2 starGrid = uv * vec2(120.0 * aspect, 120.0);
      vec2 cell = floor(starGrid);
      vec2 f = fract(starGrid) - 0.5;
      float r = hash(cell);
      if (r > 0.986) {
        float twinkle = 0.65 + 0.35 * sin(uTime * (1.4 + r * 3.0) + r * 62.0);
        float s = smoothstep(0.24, 0.02, length(f)) * twinkle;
        float heightFade = smoothstep(0.32, 0.62, uv.y);
        sky += vec3(0.95, 0.93, 0.88) * s * uStarOpacity * heightFade * 0.9;
      }
    }

    // Gentle valley fog wash near the bottom horizon
    float fogNoise = fbm(vec2(uv.x * 2.2 * aspect + uTime * 0.018, uv.y * 2.6));
    float fogBand = smoothstep(0.62, 0.0, uv.y) * (0.55 + 0.45 * fogNoise);
    sky = mix(sky, uFogColor, clamp(fogBand * uFogDensity * 0.72, 0.0, 0.85));

    // Gentle kitchen hearth smoke wisp on the hillside during evening
    if (uSmokeOpacity > 0.01) {
      vec2 smokePos = vec2(0.73, 0.22);
      vec2 sUv = uv - smokePos;
      if (sUv.y > 0.0 && sUv.y < 0.38 && abs(sUv.x) < 0.14) {
        float drift = sin(uTime * 0.35 + sUv.y * 12.0) * 0.02 * sUv.y * 4.0;
        float w = 0.012 + sUv.y * 0.16;
        float mask = exp(-pow((sUv.x - drift) / w, 2.0)) * smoothstep(0.0, 0.04, sUv.y) * smoothstep(0.38, 0.08, sUv.y);
        float puff = fbm(vec2(sUv.x * 16.0, sUv.y * 12.0 - uTime * 0.25));
        sky = mix(sky, vec3(0.78, 0.8, 0.82), mask * puff * uSmokeOpacity * 0.22);
      }
    }

    gl_FragColor = vec4(sky, 1.0);
  }
`;

export function AtmosphereWebGL() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallbackStyle, setFallbackStyle] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: false,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      // Lightweight CSS gradient fallback when WebGL is unavailable
      const unsub = scrollStore.subscribe((p) => {
        const s = getAtmosphereState(p);
        setFallbackStyle(
          `linear-gradient(180deg, rgb(${s.skyZenith.join(",")}) 0%, rgb(${s.skyMid.join(",")}) 50%, rgb(${s.skyHorizon.join(",")}) 100%)`
        );
      });
      return () => unsub();
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(window.innerWidth, window.innerHeight),
      },
      uSkyZenith: { value: new THREE.Color(122 / 255, 146 / 255, 154 / 255) },
      uSkyMid: { value: new THREE.Color(189 / 255, 202 / 255, 196 / 255) },
      uSkyHorizon: { value: new THREE.Color(243 / 255, 237 / 255, 224 / 255) },
      uSunPos: { value: new THREE.Vector2(0.56, 0.28) },
      uSunColor: { value: new THREE.Color(248 / 255, 226 / 255, 186 / 255) },
      uSunIntensity: { value: 0.48 },
      uFogColor: { value: new THREE.Color(243 / 255, 241 / 255, 232 / 255) },
      uFogDensity: { value: 0.84 },
      uStarOpacity: { value: 0.0 },
      uSmokeOpacity: { value: 0.15 },
    };

    const skyGeo = new THREE.PlaneGeometry(2, 2);
    const skyMat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });
    const skyMesh = new THREE.Mesh(skyGeo, skyMat);
    scene.add(skyMesh);

    // GPU Particle layer: fireflies & floating golden dust / pollen
    const particleCount = isMobile ? 38 : 88;
    const positions = new Float32Array(particleCount * 3);
    const seeds = new Float32Array(particleCount);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 2.0;
      positions[i * 3 + 1] = -0.95 + Math.random() * 1.45;
      positions[i * 3 + 2] = 0;
      seeds[i] = Math.random() * Math.PI * 2;
      sizes[i] = 2.0 + Math.random() * 4.5;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    pGeo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const pUniforms = {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uColor: { value: new THREE.Color("#F3C77B") },
      uPixelRatio: { value: dpr },
    };

    const pMat = new THREE.ShaderMaterial({
      uniforms: pUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        attribute float aSeed;
        attribute float aSize;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vTwinkle;
        void main() {
          vec3 pos = position;
          pos.x += sin(uTime * 0.28 + aSeed * 3.1) * 0.06;
          pos.y += cos(uTime * 0.22 + aSeed * 2.3) * 0.045;
          vTwinkle = 0.45 + 0.55 * sin(uTime * 1.6 + aSeed * 9.0);
          gl_Position = vec4(pos, 1.0);
          gl_PointSize = aSize * uPixelRatio * (0.75 + 0.5 * vTwinkle);
        }
      `,
      fragmentShader: /* glsl */ `
        precision mediump float;
        uniform float uOpacity;
        uniform vec3 uColor;
        varying float vTwinkle;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          float glow = smoothstep(0.5, 0.0, d);
          glow = pow(glow, 1.9);
          gl_FragColor = vec4(uColor, glow * vTwinkle * uOpacity);
        }
      `,
    });

    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const applyState = (p: number) => {
      const s = getAtmosphereState(p);
      uniforms.uSkyZenith.value.setRGB(
        s.skyZenith[0] / 255,
        s.skyZenith[1] / 255,
        s.skyZenith[2] / 255
      );
      uniforms.uSkyMid.value.setRGB(
        s.skyMid[0] / 255,
        s.skyMid[1] / 255,
        s.skyMid[2] / 255
      );
      uniforms.uSkyHorizon.value.setRGB(
        s.skyHorizon[0] / 255,
        s.skyHorizon[1] / 255,
        s.skyHorizon[2] / 255
      );
      uniforms.uSunPos.value.set(s.sunX, s.sunY);
      uniforms.uSunColor.value.setRGB(
        s.sunColor[0] / 255,
        s.sunColor[1] / 255,
        s.sunColor[2] / 255
      );
      uniforms.uSunIntensity.value = s.sunIntensity;
      uniforms.uFogColor.value.setRGB(
        s.fogColor[0] / 255,
        s.fogColor[1] / 255,
        s.fogColor[2] / 255
      );
      uniforms.uFogDensity.value = s.fogDensity;
      uniforms.uStarOpacity.value = s.starOpacity;
      uniforms.uSmokeOpacity.value = s.smokeOpacity;

      // Particles blend smoothly between golden dust (day/sunset) and fireflies (evening)
      if (s.fireflyIntensity > 0.05) {
        pUniforms.uColor.value.set("#F3C77B");
        pUniforms.uOpacity.value = s.fireflyIntensity * 0.92;
      } else if (s.goldDustOpacity > 0.05) {
        pUniforms.uColor.value.set("#E6AF69");
        pUniforms.uOpacity.value = s.goldDustOpacity * 0.52;
      } else {
        pUniforms.uColor.value.set("#F3F1E8");
        pUniforms.uOpacity.value = s.pollenOpacity * 0.28;
      }
    };

    const unsub = scrollStore.subscribe((p) => {
      applyState(p);
      if (reducedMotion && renderer) {
        renderer.render(scene, camera);
      }
    });

    const onResize = () => {
      if (!renderer) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      uniforms.uResolution.value.set(w, h);
      if (reducedMotion) renderer.render(scene, camera);
    };
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    let isHidden = document.hidden;
    const clock = new THREE.Clock();

    const onVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden && !reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const render = () => {
      if (isHidden || !renderer) return;
      const elapsed = clock.getElapsedTime();
      uniforms.uTime.value = elapsed;
      pUniforms.uTime.value = elapsed;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(render);
    };

    if (reducedMotion) {
      applyState(scrollStore.progress);
      renderer.render(scene, camera);
    } else {
      rafId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(rafId);
      unsub();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      skyGeo.dispose();
      skyMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer?.dispose();
    };
  }, []);

  if (fallbackStyle) {
    return (
      <div
        className="fixed inset-0 w-full h-full"
        style={{ background: fallbackStyle }}
        aria-hidden="true"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      aria-hidden="true"
    />
  );
}
