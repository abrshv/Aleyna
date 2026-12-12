"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./HomeMotion.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Homepage motion layer for ALEYNA.
 *
 * BRAND LOCKS:
 * - This component never selects, styles, or mutates the site header/navigation.
 * - It never animates h1 elements or anything inside [data-brand-lock].
 * - Keep the existing ALEYNA logo, red navigation bar, and TIMELESS LIVING
 *   headline markup/styles exactly as they are in the current project.
 */
export function HomeMotion() {
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const main = document.querySelector<HTMLElement>("#main") ??
        document.querySelector<HTMLElement>("main");
      if (!main) return;

      const hero = main.querySelector<HTMLElement>("[data-aleyna-hero]");
      const motion = gsap.matchMedia();

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        // Cinematic movement is applied to the background video only.
        const videos = main.querySelectorAll<HTMLVideoElement>("[data-aleyna-video]");
        videos.forEach((video) => {
          gsap.fromTo(
            video,
            { scale: 1.065 },
            { scale: 1, duration: 4.5, ease: "power2.out", overwrite: "auto" },
          );

          if (hero) {
            gsap.to(video, {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "bottom top",
                scrub: 0.8,
              },
            });
          }
        });

        const sections = Array.from(
          main.querySelectorAll<HTMLElement>("section:not([data-aleyna-hero])"),
        );

        sections.forEach((section) => {
          // h1 is intentionally excluded. Also skip every explicitly brand-locked area.
          const headings = Array.from(section.querySelectorAll<HTMLElement>("h2, [data-motion-heading]"))
            .filter((element) => !element.closest("[data-brand-lock]"));

          headings.forEach((heading) => {
            ScrollTrigger.create({
              trigger: heading,
              start: "top 86%",
              once: true,
              onEnter: () => {
                gsap.fromTo(
                  heading,
                  { y: 22, autoAlpha: 0 },
                  {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.78,
                    ease: "power3.out",
                    clearProps: "transform,opacity,visibility",
                  },
                );
              },
            });
          });

          const cards = Array.from(section.querySelectorAll<HTMLElement>(
            "[data-motion-card], ul > li",
          )).filter((element) => !element.closest("[data-brand-lock]"));

          if (cards.length) {
            ScrollTrigger.create({
              trigger: cards[0],
              start: "top 82%",
              once: true,
              onEnter: () => {
                gsap.fromTo(
                  cards,
                  { y: 28, autoAlpha: 0 },
                  {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.78,
                    stagger: 0.09,
                    ease: "power3.out",
                    clearProps: "transform,opacity,visibility",
                  },
                );
              },
            });
          }

          const images = Array.from(section.querySelectorAll<HTMLImageElement>("img"))
            .filter((image) => !image.closest("[data-brand-lock]"));

          images.forEach((image) => {
            ScrollTrigger.create({
              trigger: image,
              start: "top 91%",
              once: true,
              onEnter: () => {
                gsap.fromTo(
                  image,
                  { scale: 1.045 },
                  {
                    scale: 1,
                    duration: 1.2,
                    ease: "power2.out",
                    clearProps: "transform",
                  },
                );
              },
            });
          });
        });

        const footer = document.querySelector<HTMLElement>("footer");
        if (footer) {
          const footerItems = Array.from(footer.querySelectorAll<HTMLElement>("h2, h3, p, li, [data-motion-item]"))
            .filter((element) => !element.closest("[data-brand-lock]"));

          if (footerItems.length) {
            ScrollTrigger.create({
              trigger: footer,
              start: "top 88%",
              once: true,
              onEnter: () => {
                gsap.fromTo(
                  footerItems,
                  { y: 14, autoAlpha: 0 },
                  {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.62,
                    stagger: 0.035,
                    ease: "power2.out",
                    clearProps: "transform,opacity,visibility",
                  },
                );
              },
            });
          }
        }
      });

      if (progress.current) {
        gsap.to(progress.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }

      return () => motion.revert();
    },
    { scope: root, dependencies: [] },
  );

  // Video playback is optional. The existing hero image remains visible until
  // the browser confirms playback. Reduced-motion users always keep the image.
  useEffect(() => {
    const video = document.querySelector<HTMLVideoElement>("[data-aleyna-video]");
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const setReady = () => video.setAttribute("data-video-ready", "true");
    const clearReady = () => video.removeAttribute("data-video-ready");

    const syncPlayback = () => {
      if (reducedMotion.matches || document.visibilityState === "hidden") {
        video.pause();
        clearReady();
        return;
      }

      const playAttempt = video.play();
      if (playAttempt) playAttempt.catch(clearReady);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) syncPlayback();
      else {
        video.pause();
        clearReady();
      }
    });

    observer.observe(video);
    video.addEventListener("playing", setReady);
    video.addEventListener("error", clearReady);
    reducedMotion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    syncPlayback();

    return () => {
      observer.disconnect();
      video.removeEventListener("playing", setReady);
      video.removeEventListener("error", clearReady);
      reducedMotion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, []);

  return (
    <div ref={root} className={styles.motionRoot} aria-hidden="true">
      <div className={styles.progressTrack}>
        <span ref={progress} className={styles.progressBar} />
      </div>
    </div>
  );
}
