"use client";

import { useEffect, useRef } from "react";
import styles from "./hero-video-layer.module.css";

type HeroVideoLayerProps = {
  /** File stored in the project's public directory. */
  desktopSrc?: string;
  /** Optional smaller mobile MP4. Leave unset to use the desktop file everywhere. */
  mobileSrc?: string;
  /** Pass the path to the existing hero image so it remains visible before playback. */
  posterSrc?: string;
};

/**
 * Brand-safe background video layer. It does not alter the ALEYNA header,
 * logo, navigation, or TIMELESS LIVING headline.
 *
 * The video reveals itself only after playback actually starts. If autoplay is
 * blocked, the video errors, or reduced motion is enabled, the existing hero
 * image/poster remains visible instead of showing a black video rectangle.
 */
export function HeroVideoLayer({
  desktopSrc = "/videos/aleyna-hero.mp4",
  mobileSrc,
  posterSrc,
}: HeroVideoLayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const revealVideo = () => video.setAttribute("data-video-ready", "true");
    const hideVideo = () => video.removeAttribute("data-video-ready");

    const attemptPlayback = () => {
      if (reducedMotion.matches || document.visibilityState === "hidden") {
        video.pause();
        hideVideo();
        return;
      }
      const attempt = video.play();
      if (attempt && typeof attempt.catch === "function") {
        attempt.then(revealVideo).catch(hideVideo);
      }
    };

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) attemptPlayback();
          else {
            video.pause();
            hideVideo();
          }
        }, { threshold: 0.05 })
      : null;

    video.addEventListener("playing", revealVideo);
    video.addEventListener("error", hideVideo);
    reducedMotion.addEventListener?.("change", attemptPlayback);
    document.addEventListener("visibilitychange", attemptPlayback);

    if (observer) observer.observe(video);
    else attemptPlayback();

    return () => {
      observer?.disconnect();
      video.removeEventListener("playing", revealVideo);
      video.removeEventListener("error", hideVideo);
      reducedMotion.removeEventListener?.("change", attemptPlayback);
      document.removeEventListener("visibilitychange", attemptPlayback);
      video.pause();
    };
  }, [desktopSrc, mobileSrc]);

  return (
    <div data-aleyna-video-layer aria-hidden="true" className={styles.videoLayer}>
      <video
        ref={videoRef}
        data-aleyna-video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={posterSrc}
        tabIndex={-1}
        className={styles.video}
      >
        {mobileSrc ? (
          <source media="(max-width: 767px)" src={mobileSrc} type="video/mp4" />
        ) : null}
        <source src={desktopSrc} type="video/mp4" />
      </video>
    </div>
  );
}
