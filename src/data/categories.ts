/** Temporary local category list. Will be configurable from Google Sheets in the data-layer phase. */
export type Scene = "living" | "bedroom" | "dining" | "sofa" | "table" | "chair" | "wardrobe" | "accessory" | "tv" | "kitchen" | "custom";
export type CategoryKey = "living" | "bedroom" | "dining" | "sofas" | "tables" | "chairs" | "wardrobes" | "storage" | "accessories" | "tv" | "kitchen";

export const categories: { key: CategoryKey; slug: string; scene: Scene }[] = [
  { key: "living", slug: "living-room", scene: "living" },
  { key: "bedroom", slug: "bedroom", scene: "bedroom" },
  { key: "dining", slug: "dining-room", scene: "dining" },
  { key: "tv", slug: "tv-unit", scene: "tv" },
  { key: "kitchen", slug: "kitchen", scene: "kitchen" },
  { key: "sofas", slug: "sofas", scene: "sofa" },
  { key: "tables", slug: "tables", scene: "table" },
  { key: "chairs", slug: "chairs", scene: "chair" },
  { key: "wardrobes", slug: "wardrobes", scene: "wardrobe" },
  { key: "storage", slug: "storage", scene: "wardrobe" },
  { key: "accessories", slug: "accessories", scene: "accessory" },
];
