"use client";

import { useState } from "react";
import type { Product } from "@/data/product-types";
import type { Scene } from "@/data/categories";
import { SitePhoto } from "@/components/ui/SitePhoto";

export function ProductGallery({ product, scene, alt }: { product: Product; scene: Scene; alt: string }) {
  const images = [...new Set([product.mainImage, ...(product.gallery ?? [])].filter((value): value is string => Boolean(value)))];
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const visibleImages = images.filter((image) => !failedImages.includes(image));

  if (!visibleImages.length) {
    return <SitePhoto slot={`product-${product.id}`} scene={scene} alt={alt} sizes="(min-width:1024px) 600px, 100vw" className="aspect-[4/5] rounded-card" />;
  }

  const selectedIndex = Math.min(activeIndex, visibleImages.length - 1);
  const handleImageError = (image: string) => {
    setFailedImages((current) => current.includes(image) ? current : [...current, image]);
    setActiveIndex(0);
  };

  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-stone">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={visibleImages[selectedIndex]} alt={alt} loading="eager" decoding="async" referrerPolicy="no-referrer" onError={() => handleImageError(visibleImages[selectedIndex])} className="absolute inset-0 h-full w-full object-cover" />
      </div>
      {visibleImages.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6" aria-label="Product image gallery">
          {visibleImages.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View product image ${index + 1}`}
              aria-pressed={selectedIndex === index}
              className={`relative aspect-square overflow-hidden rounded-sm border ${selectedIndex === index ? "border-brand ring-1 ring-brand" : "border-stone hover:border-charcoal/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => handleImageError(image)} className="absolute inset-0 h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
