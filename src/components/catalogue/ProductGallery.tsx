"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import type { Product } from "@/data/product-types";
import type { Scene } from "@/data/categories";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { FurnitureArt } from "@/components/ui/FurnitureArt";

export function ProductGallery({ product, scene, alt }: { product: Product; scene: Scene; alt: string }) {
  const images = [...new Set([product.mainImage, ...(product.gallery ?? [])].filter((value): value is string => Boolean(value)))];
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const zoomViewportRef = useRef<HTMLDivElement>(null);

  const selectedIndex = Math.min(activeIndex, Math.max(images.length - 1, 0));
  const selectedImage = images[selectedIndex];
  const selectedImageFailed = Boolean(selectedImage && failedImages.includes(selectedImage));
  const imageCount = images.length;

  const showPrevious = () => {
    if (imageCount < 2) return;
    setActiveIndex((current) => (current - 1 + imageCount) % imageCount);
    setZoom(1);
  };

  const showNext = () => {
    if (imageCount < 2) return;
    setActiveIndex((current) => (current + 1) % imageCount);
    setZoom(1);
  };

  const handleImageError = (image: string) => {
    setFailedImages((current) => current.includes(image) ? current : [...current, image]);
  };

  const closeZoom = () => {
    setIsZoomOpen(false);
    setZoom(1);
  };

  useEffect(() => {
    if (!isZoomOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeZoom();
      if (imageCount > 1 && event.key === "ArrowLeft") showPrevious();
      if (imageCount > 1 && event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isZoomOpen, imageCount]);

  // Keep the enlarged image anchored at its top-left edge after each zoom step.
  // The scrollable area then exposes the full image in both directions.
  useEffect(() => {
    const viewport = zoomViewportRef.current;
    if (!isZoomOpen || !viewport) return;
    viewport.scrollTop = 0;
    viewport.scrollLeft = 0;
  }, [isZoomOpen, zoom, selectedIndex]);

  if (!imageCount) {
    return (
      <SitePhoto
        slot={`product-${product.id}`}
        scene={scene}
        alt={alt}
        sizes="(min-width:1024px) 600px, 100vw"
        className="aspect-[4/3] sm:aspect-[5/4]"
      />
    );
  }

  return (
    <div className="w-full">
      <div data-image-motion="true" className="image-motion-frame group relative aspect-[4/3] overflow-hidden bg-[#f3f1ee] sm:aspect-[5/4]">
        <button
          type="button"
          onClick={() => { setZoom(1); setIsZoomOpen(true); }}
          aria-label={selectedImageFailed ? "Selected product image unavailable" : "Open image viewer and zoom"}
          disabled={selectedImageFailed}
          className="absolute inset-0 z-[1] block h-full w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand"
        >
          {selectedImageFailed ? (
            <FurnitureArt scene={scene} label={alt} />
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={selectedImage}
              alt={alt}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => handleImageError(selectedImage)}
              className="image-motion-media absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
            />
          )}
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1.5 text-[0.68rem] font-medium text-charcoal opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
            Click to zoom
          </span>
        </button>

        {imageCount > 1 && (
          <>
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous product image"
              className="absolute left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-white/90 text-charcoal shadow-md transition hover:scale-105 hover:bg-brand hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next product image"
              className="absolute right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-white/90 text-charcoal shadow-md transition hover:scale-105 hover:bg-brand hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full bg-black/65 px-3 py-1.5 text-xs font-medium text-white">
              {selectedIndex + 1} / {imageCount}
            </span>
          </>
        )}
      </div>

      {imageCount > 1 && (
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4" aria-label="Product image gallery">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => { setActiveIndex(index); setZoom(1); }}
              aria-label={`View product image ${index + 1}`}
              aria-pressed={selectedIndex === index}
              className={`relative aspect-[4/3] overflow-hidden border bg-[#f3f1ee] transition ${selectedIndex === index ? "border-brand ring-1 ring-brand" : "border-transparent hover:border-brand/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"}`}
            >
              {failedImages.includes(image) ? (
                <span className="absolute inset-0 block bg-stone">
                  <FurnitureArt scene={scene} />
                </span>
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(image)}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
            </button>
          ))}
        </div>
      )}

      {isZoomOpen && selectedImage && !selectedImageFailed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Product image viewer"
          className="fixed inset-0 z-[100] flex flex-col bg-black/95 text-white"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeZoom();
          }}
        >
          <div className="flex shrink-0 items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <p className="text-xs font-medium tracking-wide text-white/75">
              {imageCount > 1 ? `Image ${selectedIndex + 1} of ${imageCount}` : "Product image"}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((current) => Math.max(1, Number((current - 0.1).toFixed(1))))}
                disabled={zoom <= 1}
                aria-label="Zoom out"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/25 transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ZoomOut className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="min-w-12 text-center text-xs tabular-nums text-white/80">{Math.round(zoom * 100)}%</span>
              <button
                type="button"
                onClick={() => setZoom((current) => Math.min(3, Number((current + 0.1).toFixed(1))))}
                disabled={zoom >= 3}
                aria-label="Zoom in"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/25 transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ZoomIn className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={closeZoom}
                aria-label="Close image viewer"
                className="ml-2 grid h-10 w-10 place-items-center rounded-full bg-white text-black transition hover:bg-brand hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 overflow-hidden px-3 pb-5 sm:px-6">
            {imageCount > 1 && (
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous product image"
                className="absolute left-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/40 transition hover:bg-brand sm:left-5"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
            )}
            <div
              ref={zoomViewportRef}
              className={`h-full w-full overflow-auto ${zoom === 1 ? "flex items-center justify-center" : "block"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedImage}
                alt={alt}
                onClick={() => setZoom((current) => Math.min(3, Number((current + 0.1).toFixed(1))))}
                className={`block cursor-${zoom === 1 ? "zoom-in" : "zoom-out"} object-contain transition-[width] duration-200 ${zoom === 1 ? "max-h-full max-w-full" : "max-h-none max-w-none"}`}
                style={zoom === 1 ? { width: "auto", height: "auto" } : { width: `${zoom * 100}%`, height: "auto" }}
              />
            </div>
            {imageCount > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label="Next product image"
                className="absolute right-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/40 transition hover:bg-brand sm:right-5"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            )}
          </div>
          <p className="shrink-0 px-4 pb-3 text-center text-[0.68rem] text-white/55">
            Use the arrows to browse. Each click or zoom button changes magnification by 10%.
          </p>
        </div>
      )}
    </div>
  );
}
