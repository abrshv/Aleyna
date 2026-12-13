import type { Scene } from "@/data/categories";
import type { Locale } from "@/i18n/config";
import type { DesignFilter } from "./furniture-design-copy";

export type FurnitureDesign = {
  slug: string;
  code: string;
  category: Exclude<DesignFilter, "all">;
  scene: Scene;
  featured: boolean;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
};

/**
 * Starter design concepts for the made-to-order catalogue.
 * Replace these illustrative records and FurnitureArt previews with ALEYNA-approved designs,
 * reference images and confirmed production specifications before public launch.
 * This catalogue is intentionally separate from the ready-product / Google Sheets store feed.
 */
export const furnitureDesigns: FurnitureDesign[] = [
  {
    slug: "modular-sofa-a01", code: "A01", category: "sofas", scene: "sofa", featured: true,
    name: { en: "Modular Sofa Concept", am: "የሞዱላር ሶፋ ዲዛይን", ti: "ናይ ሞዱላር ሶፋ ንድፊ" },
    description: {
      en: "A contemporary sofa concept that can be discussed around the seating layout and dimensions that suit your room.",
      am: "ለክፍልዎ ተስማሚ በሆነ የመቀመጫ አቀማመጥና መጠን ላይ መወያየት የሚቻልበት ዘመናዊ የሶፋ ዲዛይን።",
      ti: "ንኣቀማምጣ መቐመጢን መጠንን ክፍልኹም ብዝሰማማዕ መንገዲ ክዝተየሉ ዝኽእል ዘመናዊ ንድፊ ሶፋ።",
    },
  },
  {
    slug: "lounge-sofa-a02", code: "A02", category: "living", scene: "living", featured: true,
    name: { en: "Lounge Seating Concept", am: "የሳሎን መቀመጫ ዲዛይን", ti: "ናይ መንበሪ ክፍሊ መቐመጢ ንድፊ" },
    description: {
      en: "A coordinated living-room seating idea. Ask ALEYNA to review the arrangement for your available space.",
      am: "የሳሎን መቀመጫዎችን በአንድነት የሚያደራጅ ሐሳብ። ለቤትዎ ባለው ቦታ መሠረት ALEYNA እንዲገመግመው ይጠይቁ።",
      ti: "ንኣቀማምጣ መቐመጢ መንበሪ ክፍሊ ዝምልከት ሓሳብ። ALEYNA ንዘለኩም ቦታ ክግምግሞ ሕተቱ።",
    },
  },
  {
    slug: "platform-bed-b01", code: "B01", category: "bedroom", scene: "bedroom", featured: true,
    name: { en: "Platform Bed Concept", am: "የፕላትፎርም አልጋ ዲዛይን", ti: "ናይ ፕላትፎርም ዓራት ንድፊ" },
    description: {
      en: "A bedroom furniture concept. Confirm the bed size, headboard style and finish with ALEYNA before production.",
      am: "የመኝታ ቤት ዕቃ ዲዛይን ሐሳብ። ምርት ከመጀመሩ በፊት የአልጋውን መጠን፣ የራስጌ ቅርጽና አጨራረስ ከALEYNA ጋር ያረጋግጡ።",
      ti: "ናይ መደቀሲ ክፍሊ ኣቑሑት ንድፊ። ቅድሚ ምህርቲ መጠን ዓራት፣ ቅርጺ ርእሲ ዓራትን ኣጨራርሓን ምስ ALEYNA ኣረጋግጹ።",
    },
  },
  {
    slug: "dining-table-c01", code: "C01", category: "dining", scene: "dining", featured: false,
    name: { en: "Dining Table Concept", am: "የመመገቢያ ጠረጴዛ ዲዛይን", ti: "ናይ መመገቢ ጣውላ ንድፊ" },
    description: {
      en: "A dining-area concept to discuss with your preferred table dimensions and seating arrangement.",
      am: "በሚፈልጉት የጠረጴዛ መጠንና የመቀመጫ አቀማመጥ ላይ ለመወያየት የቀረበ የመመገቢያ ክፍል ሐሳብ።",
      ti: "ብዛዕባ መጠን ጣውላን ኣቀማምጣ መቐመጢን ክትዘትዩሉ ዝኽእል ናይ መመገቢ ክፍሊ ሓሳብ።",
    },
  },
  {
    slug: "wardrobe-b02", code: "B02", category: "storage", scene: "wardrobe", featured: false,
    name: { en: "Wardrobe Concept", am: "የልብስ ቁምሳጥን ዲዛይን", ti: "ናይ ክዳውንቲ ኣርማሪ ንድፊ" },
    description: {
      en: "A storage design concept. Interior layout, door style and overall dimensions can be reviewed for your room.",
      am: "የማከማቻ ዲዛይን ሐሳብ። የውስጥ አቀማመጥ፣ የበር ቅርጽና አጠቃላይ መጠን ለክፍልዎ ሊገመገሙ ይችላሉ።",
      ti: "ናይ ምኽዛን ንድፊ ሓሳብ። ውሽጣዊ ኣቀማምጣ፣ ቅርጺ ማዕጾን ሓፈሻዊ መጠንን ንክፍልኹም ክግምገም ይኽእል።",
    },
  },
  {
    slug: "media-console-d01", code: "D01", category: "living", scene: "table", featured: false,
    name: { en: "Media Console Concept", am: "የቴሌቪዥን ማስቀመጫ ዲዛይን", ti: "ናይ ተለቪዥን መቐመጢ ንድፊ" },
    description: {
      en: "A living-room storage concept. Discuss the width, storage arrangement and finish to suit your space.",
      am: "የሳሎን ማከማቻ ዲዛይን ሐሳብ። ለቦታዎ የሚስማማ ስፋት፣ የማከማቻ አቀማመጥና አጨራረስ ይወያዩ።",
      ti: "ናይ መንበሪ ክፍሊ መኽዘን ንድፊ ሓሳብ። ንቦታኹም ዝሰማማዕ ስፍሓት፣ ኣቀማምጣ መኽዘንን ኣጨራርሓን ዘትዩ።",
    },
  },
];

export const getFurnitureDesign = (slug: string) => furnitureDesigns.find((design) => design.slug === slug) ?? null;
