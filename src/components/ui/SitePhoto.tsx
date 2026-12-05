import Image from "next/image";
import type { Scene } from "@/data/categories";
import { getPhoto } from "@/config/images";
import { FurnitureArt } from "./FurnitureArt";

type Props = { slot: string; scene: Scene; alt?: string; landscape?: boolean; priority?: boolean; sizes: string; className?: string };

/** Shows the real photo configured for `slot`, or the illustrated placeholder. `alt` omitted = decorative. */
export function SitePhoto({ slot, scene, alt, landscape, priority, sizes, className = "" }: Props) {
  const photo = getPhoto(slot);
  return (
    <div className={`relative overflow-hidden bg-stone ${className}`}>
      {photo ? (
        <Image src={photo.src} alt={alt ?? ""} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <FurnitureArt scene={scene} landscape={landscape} label={alt} />
      )}
    </div>
  );
}
