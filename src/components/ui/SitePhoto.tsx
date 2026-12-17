import Image from "next/image";
import type { Scene } from "@/data/categories";
import { getPhoto } from "@/config/images";
import { FurnitureArt } from "./FurnitureArt";
import { RemoteCatalogueImage } from "./RemoteCatalogueImage";

type Props = {
  slot: string;
  scene: Scene;
  alt?: string;
  landscape?: boolean;
  priority?: boolean;
  sizes: string;
  className?: string;
  /** Public HTTPS image URL supplied by the read-only product catalogue. */
  src?: string;
};

/** Displays a catalogue URL, a configured local photo, or the existing illustrated fallback. */
export function SitePhoto({ slot, scene, alt, landscape, priority, sizes, className = "", src }: Props) {
  const photo = getPhoto(slot);
  return (
    <div data-image-motion="true" className={`image-motion-frame relative overflow-hidden bg-stone ${className}`}>
      {src ? (
        <RemoteCatalogueImage src={src} alt={alt ?? ""} scene={scene} priority={priority} />
      ) : photo ? (
        <Image src={photo.src} alt={alt ?? ""} fill sizes={sizes} priority={priority} className="image-motion-media object-cover" />
      ) : (
        <FurnitureArt scene={scene} landscape={landscape} label={alt} />
      )}
    </div>
  );
}
