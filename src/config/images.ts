/**
 * Photo slots. Every slot is null (illustrated placeholder shown) until a real, licensed or own
 * photograph is supplied. To use a photo: copy it to public/images/ and set { src, width, height }.
 * Remember to update the matching alt text in the dictionaries (they currently describe illustrations).
 * Slot keys: hero, brand, custom, category-<key>, product-<id>.
 */
export type PhotoSlot = { src: string; width: number; height: number };
export const photos: Record<string, PhotoSlot | null> = {
  hero: null,
  brand: null,
  custom: null,
};
export const getPhoto = (slot: string): PhotoSlot | null => photos[slot] ?? null;
