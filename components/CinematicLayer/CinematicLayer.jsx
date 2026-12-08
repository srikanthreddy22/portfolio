"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * CinematicLayer
 * A transparent, GPU-friendly bokeh/particle field rendered with Three.js.
 *
 * - Teal, violet, soft-blue, and white glowing sprites
 * - Additive blending for a dreamy, luminous atmosphere
 * - Slow sine-wave floating motion
 * - Subtle mouse-parallax camera drift
 * - Cleans up all GPU resources on unmount, pauses when tab is hidden,
 *   and respects prefers-reduced-motion.
 */
export default function CinematicLayer({ className }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- Renderer ------------------------------------------------------
    // Let Three own a fresh <canvas> per mount and append it to the
    // container. This avoids "existing context of a different type"
    // errors when the effect re-runs (StrictMode / Fast Refresh / remount),
    // since a disposed renderer's canvas keeps its old GL context.
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.style.position = "absolute";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    container.appendChild(canvas);
    const DPR = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(DPR);

    // --- Scene & camera ------------------------------------------------
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 18;

    // --- Soft radial sprite texture (drawn once on a canvas) ----------
    const paletteStyles = getComputedStyle(document.documentElement);
    const accent = paletteStyles.getPropertyValue("--accent").trim();
    const accentRgb = paletteStyles.getPropertyValue("--accent-rgb").trim();
    const accent2 = paletteStyles.getPropertyValue("--accent-2").trim();
    const accent2Rgb = paletteStyles.getPropertyValue("--accent-2-rgb").trim();
    const accentBlue = paletteStyles.getPropertyValue("--accent-blue").trim();
    const accentBlueRgb = paletteStyles
      .getPropertyValue("--accent-blue-rgb")
      .trim();
    const text = paletteStyles.getPropertyValue("--text").trim();

    const makeSprite = () => {
      const size = 128;
      const c = document.createElement("canvas");
      c.width = c.height = size;
      const ctx = c.getContext("2d");
      const g = ctx.createRadialGradient(
        size / 2,
        size / 2,
        0,
        size / 2,
        size / 2,
        size / 2
      );
      g.addColorStop(0.0, text);
      g.addColorStop(0.2, `rgba(${accentRgb},0.8)`);
      g.addColorStop(0.45, `rgba(${accent2Rgb},0.35)`);
      g.addColorStop(1.0, `rgba(${accentBlueRgb},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };
    const sprite = makeSprite();

    // --- Particle field -------------------------------------------------
    const isMobile = window.innerWidth < 768;
    const COUNT = isMobile ? 130 : 240;

    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const sizes = new Float32Array(COUNT);
    // Per-particle animation data (kept on the CPU, not uploaded to GPU)
    const seed = new Float32Array(COUNT * 4); // phaseX, phaseY, speed, ampScale
    const base = new Float32Array(COUNT * 3); // origin positions

    const palette = [
      new THREE.Color(accent),
      new THREE.Color(accent2),
      new THREE.Color(accentBlue),
      new THREE.Color(text),
    ];
    const weights = [0.36, 0.28, 0.2, 0.16];

    const pickColor = () => {
      let r = Math.random();
      for (let i = 0; i < weights.length; i++) {
        if ((r -= weights[i]) <= 0) return palette[i];
      }
      return palette[0];
    };

    const SPREAD_X = 34;
    const SPREAD_Y = 20;
    const SPREAD_Z = 22;

    for (let i = 0; i < COUNT; i++) {
      const x = (Math.random() - 0.5) * SPREAD_X;
      const y = (Math.random() - 0.5) * SPREAD_Y;
      const z = (Math.random() - 0.5) * SPREAD_Z;
      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const col = pickColor();
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;

      // depth-aware sizing — closer particles read as bigger, softer bokeh
      const depth = (z + SPREAD_Z / 2) / SPREAD_Z; // 0..1
      sizes[i] = THREE.MathUtils.lerp(0.75, 3.8, Math.random() * depth + 0.15);

      seed[i * 4] = Math.random() * Math.PI * 2; // phase X
      seed[i * 4 + 1] = Math.random() * Math.PI * 2; // phase Y
      seed[i * 4 + 2] = 0.15 + Math.random() * 0.4; // speed
      seed[i * 4 + 3] = 0.4 + Math.random() * 1.1; // amplitude scale
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    // Custom shader so we can size points per-particle and keep them soft.
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: sprite },
        uPixelRatio: { value: DPR },
        uOpacity: { value: 0.0 }, // fade in
      },
      vertexShader: /* glsl */ `
        attribute float size;
        varying vec3 vColor;
        uniform float uPixelRatio;
        void main() {
          vColor = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          // perspective attenuation so distant bokeh is smaller
          gl_PointSize = size * 42.0 * uPixelRatio / -mv.z;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uTexture;
        uniform float uOpacity;
        varying vec3 vColor;
        void main() {
          vec4 tex = texture2D(uTexture, gl_PointCoord);
          gl_FragColor = vec4(vColor, 1.0) * tex * uOpacity;
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
      vertexColors: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // --- Sizing ---------------------------------------------------------
    const setSize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    setSize();

    // --- Mouse parallax (smoothed) -------------------------------------
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    const onPointer = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      target.x = nx;
      target.y = ny;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let resizeRaf = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(setSize);
    };
    window.addEventListener("resize", onResize);

    // --- Animation loop -------------------------------------------------
    const posAttr = geometry.getAttribute("position");
    const clock = new THREE.Clock();
    let rafId = 0;
    let running = true;
    let fadeT = 0;

    const tick = () => {
      if (!running) return;
      const t = clock.getElapsedTime();
      const dt = Math.min(clock.getDelta ? 0.016 : 0.016, 0.05);

      // fade the whole field in gently on first load
      if (fadeT < 1) {
        fadeT = Math.min(1, fadeT + 0.012);
        material.uniforms.uOpacity.value = fadeT * 0.72;
      }

      if (!prefersReduced) {
        // slow sine-wave float
        for (let i = 0; i < COUNT; i++) {
          const px = seed[i * 4];
          const py = seed[i * 4 + 1];
          const sp = seed[i * 4 + 2];
          const amp = seed[i * 4 + 3];
          const bx = base[i * 3];
          const by = base[i * 3 + 1];
          const bz = base[i * 3 + 2];
          posAttr.array[i * 3] = bx + Math.sin(t * sp + px) * amp;
          posAttr.array[i * 3 + 1] =
            by + Math.cos(t * sp * 0.8 + py) * amp * 1.15;
          posAttr.array[i * 3 + 2] = bz + Math.sin(t * sp * 0.5 + px) * amp * 0.6;
        }
        posAttr.needsUpdate = true;

        // whole field drifts very slowly
        points.rotation.z = Math.sin(t * 0.05) * 0.04;
      }

      // smoothed parallax camera drift
      current.x += (target.x - current.x) * 0.045;
      current.y += (target.y - current.y) * 0.045;
      camera.position.x = current.x * 2.2;
      camera.position.y = -current.y * 1.4;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // --- Pause when tab hidden -----------------------------------------
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(rafId);
      } else if (!running) {
        running = true;
        clock.start();
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    // --- Cleanup --------------------------------------------------------
    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      geometry.dispose();
      material.dispose();
      sprite.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    };
  }, []);

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}
