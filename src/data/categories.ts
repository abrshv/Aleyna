/** Temporary local category list. Will be configurable from Google Sheets in the data-layer phase. */
export type Scene = "living" | "bedroom" | "dining" | "sofa" | "table" | "chair" | "wardrobe" | "accessory" | "custom";
export type CategoryKey = "living" | "bedroom" | "dining" | "sofas" | "tables" | "chairs" | "wardrobes" | "accessories";

export const categories: { key: CategoryKey; slug: string; scene: Scene }[] = [
  { key: "living", slug: "living-room", scene: "living" },
  { key: "bedroom", slug: "bedroom", scene: "bedroom" },
  { key: "dining", slug: "dining-room", scene: "dining" },
  { key: "sofas", slug: "sofas", scene: "sofa" },
  { key: "tables", slug: "tables", scene: "table" },
  { key: "chairs", slug: "chairs", scene: "chair" },
  { key: "wardrobes", slug: "wardrobes", scene: "wardrobe" },
  { key: "accessories", slug: "accessories", scene: "accessory" },
];
