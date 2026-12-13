/**
 * Compatibility exports for existing ALEYNA components.
 * The public Made to Order catalogue is now loaded from Google Sheets.
 * This intentionally contains no local sample design records.
 */
export type {
  FurnitureDesign,
  FurnitureDesignCategory,
} from "@/lib/sheets/made-to-order";

import type { FurnitureDesign } from "@/lib/sheets/made-to-order";

/** Empty compatibility value; do not use as a catalogue data source. */
export const furnitureDesigns: FurnitureDesign[] = [];
