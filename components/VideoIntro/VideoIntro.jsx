"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import CinematicLayer from "@/components/CinematicLayer/CinematicLayer";
import { assetPath } from "@/lib/assetPath";
import styles from "./VideoIntro.module.css";

const HINT_TIMEOUT = 6000;

export default function VideoIntro({
  tagline = "Portfolio",
  firstName = "First",
  lastName = "Last",
  role = "Developer",
  subtitle = "",
  linkedin,
  github,
  email,
}) {
  const rootRef = useRef(null);
  const fgVideoRef = useRef(null);
  const bgVideoRef = useRef(null);
  const contentRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showHint, setShowHint] = useState(true);
  const [ready, setReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [loopFading, setLoopFading] = useState(false);

  // --- Keep the ambient background video in sync with the foreground ---
  const syncBg = () => {
    const fg = fgVideoRef.current;
    const bg = bgVideoRef.current;
    if (!fg) return;
    if (bg && Math.abs(bg.currentTime - fg.currentTime) > 0.25) {
      bg.currentTime = fg.currentTime;
    }
    if (isMuted && Number.isFinite(fg.duration)) {
      if (fg.duration - fg.currentTime <= 0.25) setLoopFading(true);
      else if (fg.currentTime <= 0.2) setLoopFading(false);
    }
  };

  // --- Autoplay kick + readiness --------------------------------------
  useEffect(() => {
    const fg = fgVideoRef.current;
    const bg = bgVideoRef.current;
    if (!fg) return;

    const start = () => {
      setReady(true);
      fg.play().catch(() => {});
      bg?.play().catch(() => {});
    };

    if (fg.readyState >= 2) start();
    else fg.addEventListener("loadeddata", start, { once: true });

    // Safety net: never leave the hero hidden if the video stalls or the
    // browser blocks the media event (e.g. strict autoplay policies).
    const fallback = setTimeout(start, 1400);

    return () => {
      clearTimeout(fallback);
      fg.removeEventListener("loadeddata", start);
    };
  }, []);

  // --- Auto-hide the "tap for sound" hint -----------------------------
  useEffect(() => {
    if (!showHint) return;
    const id = setTimeout(() => setShowHint(false), HINT_TIMEOUT);
    return () => clearTimeout(id);
  }, [showHint]);

  // --- GSAP entrance choreography -------------------------------------
  useEffect(() => {
    if (!ready) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // The whole-stage fade-up from black is handled in CSS via the
      // [data-ready="1"] attribute — that keeps base visibility resilient
      // even if this animation is interrupted or reverted. GSAP here only
      // choreographs the child entrance (resting state is fully visible).
      if (prefersReduced) {
        gsap.set(`.${styles.animItem}`, { opacity: 1, y: 0, filter: "none" });
        return;
      }

      const tl = gsap.timeline({ delay: 0.35 });
      tl.from(`.${styles.tagline}`, {
        y: 24,
        opacity: 0,
        filter: "blur(8px)",
        duration: 1,
        ease: "power3.out",
      })
        .from(
          `.${styles.nameLine}`,
          {
            yPercent: 115,
            opacity: 0,
            duration: 1.25,
            ease: "expo.out",
            stagger: 0.12,
          },
          "-=0.55"
        )
        .from(
          `.${styles.role}`,
          { y: 22, opacity: 0, duration: 0.9, ease: "power3.out" },
          "-=0.7"
        )
        .from(
          `.${styles.subtitle}`,
          { y: 18, opacity: 0, duration: 0.9, ease: "power3.out" },
          "-=0.65"
        )
        .from(
          `.${styles.links} > *`,
          { y: 14, opacity: 0, duration: 0.7, ease: "power2.out", stagger: 0.1 },
          "-=0.55"
        )
        .from(
          `.${styles.controls} > *`,
          { scale: 0.8, opacity: 0, duration: 0.6, ease: "back.out(1.7)", stagger: 0.1 },
          "-=0.5"
        )
        .from(
          `.${styles.scrollIndicator}`,
          { opacity: 0, y: 10, duration: 0.8, ease: "power2.out" },
          "-=0.3"
        );
    }, rootRef);

    return () => ctx.revert();
  }, [ready]);

  // --- Controls -------------------------------------------------------
  const togglePlay = () => {
    const fg = fgVideoRef.current;
    const bg = bgVideoRef.current;
    if (!fg) return;
    if (fg.paused) {
      fg.play().catch(() => {});
      bg?.play().catch(() => {});
      setIsPlaying(true);
    } else {
      fg.pause();
      bg?.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const fg = fgVideoRef.current;
    if (!fg) return;
    const nextMuted = !fg.muted;
    fg.muted = nextMuted;
    setIsMuted(nextMuted);
    setLoopFading(false);
    setShowHint(false);
    if (!nextMuted) {
      // Unmuting (this click is the required user gesture): play the clip
      // through once from the start with sound. `loop` is bound to isMuted,
      // so it's now disabled and the audio won't repeat.
      fg.currentTime = 0;
      fg.play().catch(() => {});
    }
  };

  // When the unmuted clip finishes, re-mute and quietly resume the ambient
  // visual loop — so sound plays exactly once instead of repeating forever.
  const handleEnded = () => {
    const fg = fgVideoRef.current;
    const bg = bgVideoRef.current;
    if (!fg) return;
    fg.muted = true;
    setIsMuted(true);
    setLoopFading(false);
    fg.currentTime = 0;
    fg.play().catch(() => {});
    bg?.play().catch(() => {});
  };

  const scrollNext = () => {
    const el = document.getElementById("about");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={rootRef}
      className={styles.hero}
      aria-label="Intro"
      data-ready={ready ? "1" : "0"}
    >
      <div className={styles.sticky}>
        {/* Ambient blurred background video */}
        <video
          ref={bgVideoRef}
          className={`${styles.bgVideo} ${videoFailed ? styles.videoUnavailable : ""} ${loopFading ? styles.loopFading : ""}`}
          src={assetPath("/media/hero.mp4")}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        />

        {/* Foreground hero video */}
        <div
          className={`${styles.fgWrap} ${videoFailed ? styles.videoUnavailable : ""} ${loopFading ? styles.loopFading : ""}`}
        >
          <video
            ref={fgVideoRef}
            className={styles.fgVideo}
            src={assetPath("/media/hero.mp4")}
            autoPlay
            muted
            loop={isMuted}
            playsInline
            preload="auto"
            onLoadedData={() => setVideoFailed(false)}
            onTimeUpdate={syncBg}
            onEnded={handleEnded}
            onError={() => setVideoFailed(true)}
          />
        </div>

        {/* Cinematic overlays */}
        <div className={styles.grain} aria-hidden="true" />
        <div className={styles.gradient} aria-hidden="true" />
        <div className={styles.vignette} aria-hidden="true" />

        {/* Three.js bokeh particle field */}
        <CinematicLayer className={styles.particles} />

        {/* Landing content */}
        <div ref={contentRef} className={styles.content}>
          <div className={styles.copy}>
            <span className={`${styles.tagline} ${styles.animItem}`}>
              {tagline}
            </span>

            <h1 className={styles.name}>
              <span className={styles.nameMask}>
                <span className={`${styles.nameLine} ${styles.animItem}`}>
                  {firstName}
                </span>
              </span>
              <span className={styles.nameMask}>
                <span
                  className={`${styles.nameLine} ${styles.nameLineAccent} ${styles.animItem}`}
                >
                  {lastName}
                </span>
              </span>
            </h1>

            <p className={`${styles.role} ${styles.animItem}`}>{role}</p>
            {subtitle && (
              <p className={`${styles.subtitle} ${styles.animItem}`}>
                {subtitle}
              </p>
            )}

            <div className={`${styles.links} ${styles.animItem}`}>
              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  LinkedIn
                </a>
              )}
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  GitHub
                </a>
              )}
              {email && (
                <a href={`mailto:${email}`} className={styles.link}>
                  Email
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Glassmorphism controls */}
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.ctrlBtn}
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button
            type="button"
            className={styles.ctrlBtn}
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
          >
            {isMuted ? <MutedIcon /> : <SoundIcon />}
          </button>
        </div>

        {/* Tap for sound badge */}
        {isMuted && showHint && (
          <button
            type="button"
            className={styles.soundHint}
            onClick={toggleMute}
            aria-label="Tap for sound"
          >
            <span className={styles.soundHintDot} />
            <span className={styles.soundHintText}>Tap for sound</span>
          </button>
        )}

        {/* Scroll indicator */}
        <button
          type="button"
          className={styles.scrollIndicator}
          onClick={scrollNext}
          aria-label="Scroll to next section"
        >
          <span className={styles.scrollLabel}>Scroll</span>
          <span className={styles.scrollTrack}>
            <span className={styles.scrollPulse} />
          </span>
        </button>
      </div>
    </section>
  );
}

/* --- Inline icons ---------------------------------------------------- */
function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
  );
}
function SoundIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M3 10v4h4l5 5V5L7 10H3zm13.5 2a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z" />
    </svg>
  );
}
function MutedIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M3 10v4h4l5 5V5L7 10H3zm18.3-1.3-1.4-1.4L17 10.2l-2.9-2.9-1.4 1.4L15.6 12l-2.9 2.9 1.4 1.4L17 13.4l2.9 2.9 1.4-1.4L18.4 12z" />
    </svg>
  );
}
