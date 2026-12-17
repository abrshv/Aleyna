"use client";

import { useEffect } from "react";

/**
 * Adds one viewport observer for all marked image frames, including images
 * inserted during client-side route changes. Content stays visible when JS
 * or IntersectionObserver is unavailable.
 */
export function ImageMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reduceMotion.matches || !("IntersectionObserver" in window)) return;

    root.classList.add("image-motion-ready");
    const observed = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("image-motion-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    const observeFrame = (element: Element) => {
      if (observed.has(element)) return;
      observed.add(element);
      observer.observe(element);
    };

    const scanNode = (node: Node) => {
      if (!(node instanceof Element)) return;
      if (node.matches("[data-image-motion]")) observeFrame(node);
      node.querySelectorAll("[data-image-motion]").forEach(observeFrame);
    };

    document.querySelectorAll("[data-image-motion]").forEach(observeFrame);
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach(scanNode);
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      root.classList.remove("image-motion-ready");
    };
  }, []);

  return null;
}
