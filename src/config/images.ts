/**
 * Local photo slots used by the website.
 * Keep image assets in public/images and update the matching localized alt text
 * whenever a photograph is replaced.
 */
export type PhotoSlot = { src: string; width: number; height: number };

export const photos: Record<string, PhotoSlot | null> = {
  hero: {
    src: "/images/aleyna-hero-living-room.webp",
    width: 1536,
    height: 1024,
  },
  // Add verified Aleyna-owned or properly licensed photography when supplied.
  brand: {
  src: "/images/about aleyna.png",
    width: 941,
  height: 1672,
},
  custom: {
  src: "/images/Custom Design.png",
  width: 1536,
  height: 1024,
},

  "category-sofas": {
  src: "/images/sofa.jpg",
  width: 537,
  height: 607,
},

};

export const getPhoto = (slot: string): PhotoSlot | null => photos[slot] ?? null;
