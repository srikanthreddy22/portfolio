"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const MOBILE_BREAKPOINT = 768;
const PARTICLE_COUNT_MOBILE = 130;
const PARTICLE_COUNT_DESKTOP = 240;
const MAX_PIXEL_RATIO = 1.75;

const SPREAD_X = 34;
const SPREAD_Y = 20;
const SPREAD_Z = 22;

const PALETTE_WEIGHTS = [0.36, 0.28, 0.2, 0.16];
const SPRITE_SIZE = 128;

const VERTEX_SHADER = /* glsl */ `
  attribute float size;
  varying vec3 vColor;
  uniform float uPixelRatio;
  void main() {
    vColor = color;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    // Perspective attenuation so distant bokeh appears smaller.
    gl_PointSize = size * 42.0 * uPixelRatio / -mv.z;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uOpacity;
  varying vec3 vColor;
  void main() {
    vec4 tex = texture2D(uTexture, gl_PointCoord);
    gl_FragColor = vec4(vColor, 1.0) * tex * uOpacity;
  }
`;

function readThemePalette() {
  const rootStyles = getComputedStyle(document.documentElement);
  return {
    accent: rootStyles.getPropertyValue("--accent").trim(),
    accentRgb: rootStyles.getPropertyValue("--accent-rgb").trim(),
    accent2: rootStyles.getPropertyValue("--accent-2").trim(),
    accent2Rgb: rootStyles.getPropertyValue("--accent-2-rgb").trim(),
    accentBlue: rootStyles.getPropertyValue("--accent-blue").trim(),
    accentBlueRgb: rootStyles.getPropertyValue("--accent-blue-rgb").trim(),
    text: rootStyles.getPropertyValue("--text").trim(),
  };
}

function createBokehTexture(palette) {
  const canvas = document.createElement("canvas");
  canvas.width = SPRITE_SIZE;
  canvas.height = SPRITE_SIZE;

  const ctx = canvas.getContext("2d");
  const center = SPRITE_SIZE / 2;
  const gradient = ctx.createRadialGradient(
    center,
    center,
    0,
    center,
    center,
    center
  );

  gradient.addColorStop(0.0, palette.text);
  gradient.addColorStop(0.2, `rgba(${palette.accentRgb},0.8)`);
  gradient.addColorStop(0.45, `rgba(${palette.accent2Rgb},0.35)`);
  gradient.addColorStop(1.0, `rgba(${palette.accentBlueRgb},0)`);

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function pickWeightedColor(paletteColors, weights) {
  let roll = Math.random();
  for (let i = 0; i < weights.length; i += 1) {
    roll -= weights[i];
    if (roll <= 0) return paletteColors[i];
  }
  return paletteColors[0];
}

function createParticleField({ count, palette, spriteTexture, pixelRatio }) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  // Per-particle animation metadata kept on the CPU.
  const seed = new Float32Array(count * 4);
  const basePositions = new Float32Array(count * 3);

  const paletteColors = [
    new THREE.Color(palette.accent),
    new THREE.Color(palette.accent2),
    new THREE.Color(palette.accentBlue),
    new THREE.Color(palette.text),
  ];

  for (let i = 0; i < count; i += 1) {
    const x = (Math.random() - 0.5) * SPREAD_X;
    const y = (Math.random() - 0.5) * SPREAD_Y;
    const z = (Math.random() - 0.5) * SPREAD_Z;

    basePositions[i * 3] = x;
    basePositions[i * 3 + 1] = y;
    basePositions[i * 3 + 2] = z;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    const color = pickWeightedColor(paletteColors, PALETTE_WEIGHTS);
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;

    // Closer particles read as larger, softer bokeh.
    const depth = (z + SPREAD_Z / 2) / SPREAD_Z;
    sizes[i] = THREE.MathUtils.lerp(0.75, 3.8, Math.random() * depth + 0.15);

    seed[i * 4] = Math.random() * Math.PI * 2;
    seed[i * 4 + 1] = Math.random() * Math.PI * 2;
    seed[i * 4 + 2] = 0.15 + Math.random() * 0.4;
    seed[i * 4 + 3] = 0.4 + Math.random() * 1.1;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTexture: { value: spriteTexture },
      uPixelRatio: { value: pixelRatio },
      uOpacity: { value: 0.0 },
    },
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    vertexColors: true,
  });

  const points = new THREE.Points(geometry, material);

  return { geometry, material, points, seed, basePositions };
}

/**
 * Transparent, GPU-friendly bokeh/particle field rendered with Three.js.
 * Supports sine-wave float, smoothed mouse parallax, visibility pausing,
 * prefers-reduced-motion, and full GPU resource disposal on unmount.
 */
export default function CinematicLayer({ className }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Let Three own a fresh <canvas> per mount to avoid context-type conflicts
    // across StrictMode, Fast Refresh, or remounts after disposal.
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);

    const pixelRatio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
    renderer.setPixelRatio(pixelRatio);

    const canvas = renderer.domElement;
    canvas.style.position = "absolute";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 18;

    const palette = readThemePalette();
    const spriteTexture = createBokehTexture(palette);
    const particleCount =
      window.innerWidth < MOBILE_BREAKPOINT
        ? PARTICLE_COUNT_MOBILE
        : PARTICLE_COUNT_DESKTOP;

    const { geometry, material, points, seed, basePositions } =
      createParticleField({
        count: particleCount,
        palette,
        spriteTexture,
        pixelRatio,
      });
    scene.add(points);

    const updateSize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    updateSize();

    const targetParallax = { x: 0, y: 0 };
    const currentParallax = { x: 0, y: 0 };

    const handlePointerMove = (event) => {
      targetParallax.x = (event.clientX / window.innerWidth) * 2 - 1;
      targetParallax.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    let resizeRafId = 0;
    const handleResize = () => {
      cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(updateSize);
    };
    window.addEventListener("resize", handleResize);

    const positionAttribute = geometry.getAttribute("position");
    const clock = new THREE.Clock();
    let frameRafId = 0;
    let isRunning = true;
    let fadeProgress = 0;

    const tick = () => {
      if (!isRunning) return;
      const elapsed = clock.getElapsedTime();

      if (fadeProgress < 1) {
        fadeProgress = Math.min(1, fadeProgress + 0.012);
        material.uniforms.uOpacity.value = fadeProgress * 0.72;
      }

      if (!prefersReducedMotion) {
        for (let i = 0; i < particleCount; i += 1) {
          const phaseX = seed[i * 4];
          const phaseY = seed[i * 4 + 1];
          const speed = seed[i * 4 + 2];
          const amplitude = seed[i * 4 + 3];

          const baseX = basePositions[i * 3];
          const baseY = basePositions[i * 3 + 1];
          const baseZ = basePositions[i * 3 + 2];

          positionAttribute.array[i * 3] =
            baseX + Math.sin(elapsed * speed + phaseX) * amplitude;
          positionAttribute.array[i * 3 + 1] =
            baseY + Math.cos(elapsed * speed * 0.8 + phaseY) * amplitude * 1.15;
          positionAttribute.array[i * 3 + 2] =
            baseZ + Math.sin(elapsed * speed * 0.5 + phaseX) * amplitude * 0.6;
        }
        positionAttribute.needsUpdate = true;

        points.rotation.z = Math.sin(elapsed * 0.05) * 0.04;
      }

      currentParallax.x += (targetParallax.x - currentParallax.x) * 0.045;
      currentParallax.y += (targetParallax.y - currentParallax.y) * 0.045;
      camera.position.x = currentParallax.x * 2.2;
      camera.position.y = -currentParallax.y * 1.4;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      frameRafId = requestAnimationFrame(tick);
    };
    frameRafId = requestAnimationFrame(tick);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        isRunning = false;
        cancelAnimationFrame(frameRafId);
      } else if (!isRunning) {
        isRunning = true;
        clock.start();
        frameRafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isRunning = false;
      cancelAnimationFrame(frameRafId);
      cancelAnimationFrame(resizeRafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      geometry.dispose();
      material.dispose();
      spriteTexture.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    };
  }, []);

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}
