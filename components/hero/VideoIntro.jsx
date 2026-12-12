"use client";

import { useEffect, useRef, useState } from "react";

import CinematicLayer from "@/components/ui/CinematicLayer";
import ExternalLink from "@/components/ui/ExternalLink";
import { MEDIA_ASSETS } from "@/constants/assets";
import { assetPath } from "@/utils/assetPath";

import HeroControls from "./HeroControls";
import ScrollIndicator from "./ScrollIndicator";
import { useHeroEntrance } from "./useHeroEntrance";
import styles from "./VideoIntro.module.css";

const HINT_TIMEOUT_MS = 6000;
const READY_FALLBACK_MS = 1400;
const BG_SYNC_THRESHOLD_SEC = 0.25;
const LOOP_FADE_LEAD_SEC = 0.25;
const LOOP_FADE_RESET_SEC = 0.2;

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
  const foregroundVideoRef = useRef(null);
  const backgroundVideoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showHint, setShowHint] = useState(true);
  const [ready, setReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [loopFading, setLoopFading] = useState(false);

  const heroVideoSrc = assetPath(MEDIA_ASSETS.heroVideo);

  const syncBackgroundVideo = () => {
    const foregroundVideo = foregroundVideoRef.current;
    const backgroundVideo = backgroundVideoRef.current;
    if (!foregroundVideo) return;

    if (
      backgroundVideo &&
      Math.abs(backgroundVideo.currentTime - foregroundVideo.currentTime) >
        BG_SYNC_THRESHOLD_SEC
    ) {
      backgroundVideo.currentTime = foregroundVideo.currentTime;
    }

    if (isMuted && Number.isFinite(foregroundVideo.duration)) {
      const remaining = foregroundVideo.duration - foregroundVideo.currentTime;
      if (remaining <= LOOP_FADE_LEAD_SEC) {
        setLoopFading(true);
      } else if (foregroundVideo.currentTime <= LOOP_FADE_RESET_SEC) {
        setLoopFading(false);
      }
    }
  };

  useEffect(() => {
    const foregroundVideo = foregroundVideoRef.current;
    const backgroundVideo = backgroundVideoRef.current;
    if (!foregroundVideo) return;

    let fallbackTimeoutId;

    const startPlayback = () => {
      clearTimeout(fallbackTimeoutId);
      setReady(true);
      foregroundVideo.play().catch(() => {});
      backgroundVideo?.play().catch(() => {});
    };

    if (foregroundVideo.readyState >= 2) {
      startPlayback();
    } else {
      foregroundVideo.addEventListener("loadeddata", startPlayback, {
        once: true,
      });
      // Safety net so strict autoplay policies never leave the hero hidden.
      fallbackTimeoutId = setTimeout(startPlayback, READY_FALLBACK_MS);
    }

    return () => {
      clearTimeout(fallbackTimeoutId);
      foregroundVideo.removeEventListener("loadeddata", startPlayback);
    };
  }, []);

  useEffect(() => {
    if (!showHint) return;
    const timeoutId = setTimeout(() => setShowHint(false), HINT_TIMEOUT_MS);
    return () => clearTimeout(timeoutId);
  }, [showHint]);

  useHeroEntrance({ rootRef, ready, styles });

  const togglePlay = () => {
    const foregroundVideo = foregroundVideoRef.current;
    const backgroundVideo = backgroundVideoRef.current;
    if (!foregroundVideo) return;

    if (foregroundVideo.paused) {
      foregroundVideo.play().catch(() => {});
      backgroundVideo?.play().catch(() => {});
      setIsPlaying(true);
    } else {
      foregroundVideo.pause();
      backgroundVideo?.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const foregroundVideo = foregroundVideoRef.current;
    if (!foregroundVideo) return;

    const nextMuted = !foregroundVideo.muted;
    foregroundVideo.muted = nextMuted;
    setIsMuted(nextMuted);
    setLoopFading(false);
    setShowHint(false);

    if (!nextMuted) {
      // Restart from the beginning so sound plays cleanly once per unmute.
      foregroundVideo.currentTime = 0;
      foregroundVideo.play().catch(() => {});
    }
  };

  const handleVideoEnded = () => {
    const foregroundVideo = foregroundVideoRef.current;
    const backgroundVideo = backgroundVideoRef.current;
    if (!foregroundVideo) return;

    // Re-mute after one unmuted pass and resume the silent ambient loop.
    foregroundVideo.muted = true;
    setIsMuted(true);
    setLoopFading(false);
    foregroundVideo.currentTime = 0;
    foregroundVideo.play().catch(() => {});
    backgroundVideo?.play().catch(() => {});
  };

  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    aboutSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const videoStateClasses = `${videoFailed ? styles.videoUnavailable : ""} ${loopFading ? styles.loopFading : ""}`;

  return (
    <section
      ref={rootRef}
      className={styles.hero}
      aria-label="Intro"
      data-ready={ready ? "1" : "0"}
    >
      <div className={styles.sticky}>
        <video
          ref={backgroundVideoRef}
          className={`${styles.bgVideo} ${videoStateClasses}`}
          src={heroVideoSrc}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        />

        <div className={`${styles.fgWrap} ${videoStateClasses}`}>
          <video
            ref={foregroundVideoRef}
            className={styles.fgVideo}
            src={heroVideoSrc}
            autoPlay
            muted
            loop={isMuted}
            playsInline
            preload="auto"
            onLoadedData={() => setVideoFailed(false)}
            onTimeUpdate={syncBackgroundVideo}
            onEnded={handleVideoEnded}
            onError={() => setVideoFailed(true)}
          />
        </div>

        <div className={styles.grain} aria-hidden="true" />
        <div className={styles.gradient} aria-hidden="true" />
        <div className={styles.vignette} aria-hidden="true" />

        <CinematicLayer className={styles.particles} />

        <div className={styles.content}>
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
                <ExternalLink href={linkedin} className={styles.link}>
                  LinkedIn
                </ExternalLink>
              )}
              {github && (
                <ExternalLink href={github} className={styles.link}>
                  GitHub
                </ExternalLink>
              )}
              {email && (
                <a href={`mailto:${email}`} className={styles.link}>
                  Email
                </a>
              )}
            </div>
          </div>
        </div>

        <HeroControls
          isPlaying={isPlaying}
          isMuted={isMuted}
          showHint={showHint}
          onTogglePlay={togglePlay}
          onToggleMute={toggleMute}
          styles={styles}
        />

        <ScrollIndicator onClick={scrollToAbout} styles={styles} />
      </div>
    </section>
  );
}
