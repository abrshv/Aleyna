"use client";

import { useEffect, useState } from "react";

/* eslint-disable @next/next/no-img-element */

export type HeroProductSlide = {
  src: string;
  alt: string;
};

type Props = {
  slides: HeroProductSlide[];
};

/** Cross-fading homepage carousel using the business's own catalogue photographs. */
export function HeroProductSlideshow({ slides }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(interval);
  }, [slides.length]);

  if (!slides.length) return null;

  return (
    <div
      data-hero-product-slideshow
      role="region"
      aria-label="Featured ALEYNA furniture"
      aria-roledescription="carousel"
      className="absolute inset-0 overflow-hidden"
    >
      {slides.map((slide, index) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={index === activeIndex ? slide.alt : ""}
          aria-hidden={index !== activeIndex}
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={index === 0 ? "high" : "auto"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${index === activeIndex ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      {slides.length > 1 && (
        <div className="absolute bottom-7 right-6 z-20 flex items-center gap-2 sm:right-10 lg:right-14">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show featured product photo ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full border border-white/80 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${index === activeIndex ? "w-8 bg-white" : "w-2.5 bg-white/35 hover:bg-white/75"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
