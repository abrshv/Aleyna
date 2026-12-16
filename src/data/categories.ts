/** Categories available to the ready-stock collections catalogue. */
/** TV Unit replaces the former Living Room category; Kitchen is a separate collection. */
export type Scene =
  | "living"
  | "tv-unit"
  | "kitchen"
  | "bedroom"
  | "dining"
  | "sofa"
  | "table"
  | "chair"
  | "wardrobe"
  | "accessory"
  | "custom";

export type CategoryKey =
  | "tv-unit"
  | "kitchen"
  | "bedroom"
  | "dining"
  | "sofas"
  | "tables"
  | "chairs"
  | "wardrobes"
  | "accessories";

export const categories: { key: CategoryKey; slug: string; scene: Scene }[] = [
  { key: "tv-unit", slug: "tv-unit", scene: "tv-unit" },
  { key: "kitchen", slug: "kitchen", scene: "kitchen" },
  { key: "bedroom", slug: "bedroom", scene: "bedroom" },
  { key: "dining", slug: "dining-room", scene: "dining" },
  { key: "sofas", slug: "sofas", scene: "sofa" },
  { key: "tables", slug: "tables", scene: "table" },
  { key: "chairs", slug: "chairs", scene: "chair" },
  { key: "wardrobes", slug: "wardrobes", scene: "wardrobe" },
  { key: "accessories", slug: "accessories", scene: "accessory" },
];
