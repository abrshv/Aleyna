"use client";

import { useEffect, useState } from "react";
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
  // Keep every supplied image in the strip. Failed URLs become placeholders instead of disappearing.

  const selectedIndex = Math.min(activeIndex, Math.max(images.length - 1, 0));
  const selectedImage = images[selectedIndex];
  const selectedImageFailed = Boolean(selectedImage && failedImages.includes(selectedImage));

  const showPrevious = () => {
    if (images.length < 2) return;
    setActiveIndex((current) => (current - 1 + images.length) % images.length);
    setZoom(1);
  };

  const showNext = () => {
    if (images.length < 2) return;
    setActiveIndex((current) => (current + 1) % images.length);
    setZoom(1);
  };

  const handleImageError = (image: string) => {
    setFailedImages((current) => current.includes(image) ? current : [...current, image]);
  };

  const openZoom = () => {
    setZoom(1);
    setIsZoomOpen(true);
  };

  const closeZoom = () => {
    setIsZoomOpen(false);
    setZoom(1);
  };

  const imageCount = images.length;

  useEffect(() => {
    if (!isZoomOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsZoomOpen(false);
        setZoom(1);
      }
      if (imageCount > 1 && event.key === "ArrowLeft") {
        setActiveIndex((current) => (current - 1 + imageCount) % imageCount);
        setZoom(1);
      }
      if (imageCount > 1 && event.key === "ArrowRight") {
        setActiveIndex((current) => (current + 1) % imageCount);
        setZoom(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isZoomOpen, imageCount]);

  if (!images.length) {
    return <SitePhoto slot={`product-${product.id}`} scene={scene} alt={alt} sizes="(min-width:1024px) 600px, 100vw" className="aspect-[5/4] rounded-card lg:aspect-auto lg:h-full lg:min-h-[560px]" />;
  }

  return (
    <div className="relative h-full w-full">
      {/* Main product image: kept compact so the details remain visible without excessive scrolling. */}
      <div data-image-motion="true" className="image-motion-frame group relative aspect-[5/4] overflow-hidden rounded-card bg-[#f3f1ee] lg:aspect-auto lg:h-full lg:min-h-[560px]">
        <button
          type="button"
          onClick={openZoom}
          aria-label={selectedImageFailed ? "Selected product image unavailable" : "Open image viewer and zoom"}
          disabled={selectedImageFailed}
          className="absolute inset-0 block h-full w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand"
        >
          {selectedImageFailed ? (
            <FurnitureArt scene={scene} label={alt} />
          ) : (
            <>
              {product.slug === "mira-platform-bed" && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={selectedImage}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-0 z-0 h-full w-full scale-110 object-cover opacity-55 blur-2xl"
                />
              )}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedImage}
                alt={alt}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => handleImageError(selectedImage)}
                className="image-motion-media absolute inset-0 z-10 h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.015]"
              />
            </>
          )}
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1.5 text-[0.68rem] font-medium text-charcoal opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
            Click to zoom
          </span>
        </button>

        {images.length > 1 && (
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
            <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/65 px-3 py-1.5 text-xs font-medium text-white">
              {selectedIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div data-image-motion="true" className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:absolute lg:bottom-4 lg:left-4 lg:right-4 lg:z-20 lg:mt-0 lg:justify-center lg:rounded-md lg:bg-white/85 lg:p-2 lg:backdrop-blur-sm" aria-label="Product image gallery">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => { setActiveIndex(index); setZoom(1); }}
              aria-label={`View product image ${index + 1}`}
              aria-pressed={selectedIndex === index}
              className={`relative h-[56px] w-[56px] shrink-0 overflow-hidden rounded-sm border bg-[#f3f1ee] transition-[border-color,box-shadow] duration-200 sm:h-[64px] sm:w-[64px] ${selectedIndex === index ? "border-brand ring-1 ring-brand shadow-[0_3px_10px_rgba(201,21,32,0.14)]" : "border-stone hover:border-brand/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"}`}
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
                  className="absolute inset-0 h-full w-full object-contain p-1"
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
              {images.length > 1 ? `Image ${selectedIndex + 1} of ${images.length}` : "Product image"}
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

          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-3 pb-5 sm:px-6">
            {images.length > 1 && (
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous product image"
                className="absolute left-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/40 transition hover:bg-brand sm:left-5"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
            )}
            <div className="flex h-full w-full items-center justify-center overflow-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedImage}
                alt={alt}
                onClick={() => setZoom((current) => Math.min(3, Number((current + 0.1).toFixed(1))))}
                className={`cursor-${zoom === 1 ? "zoom-in" : "zoom-out"} object-contain transition-[width] duration-200 ${zoom === 1 ? "max-h-full max-w-full" : "max-h-none max-w-none"}`}
                style={zoom === 1 ? { width: "auto", height: "auto" } : { width: `${zoom * 100}%`, height: "auto" }}
              />
            </div>
            {images.length > 1 && (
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
          <p className="shrink-0 pb-3 text-center text-[0.68rem] text-white/55">
            Use the arrows to browse. Each click or zoom button changes magnification by 10%.
          </p>
        </div>
      )}
    </div>
  );
}
