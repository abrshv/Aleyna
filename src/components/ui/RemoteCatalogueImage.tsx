"use client";

import { useState } from "react";
import type { Scene } from "@/data/categories";
import { FurnitureArt } from "./FurnitureArt";

type Props = { src: string; alt: string; scene: Scene; priority?: boolean };

/**
 * Catalogue image from a business-managed HTTPS URL. A native img is intentional here:
 * the business may use different image hosts over time, so the project does not need an
 * unsafe wildcard Next.js remotePatterns rule. On failure, retain the existing illustration.
 */
export function RemoteCatalogueImage({ src, alt, scene, priority }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) return <FurnitureArt scene={scene} label={alt} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="image-motion-media absolute inset-0 h-full w-full object-contain p-3"
    />
  );
}
