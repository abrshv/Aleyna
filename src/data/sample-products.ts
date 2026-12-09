import type { Product } from "./product-types";

const SAMPLE_DESC = {
  en: "Temporary sample listing used to preview the catalogue design. Real product details will be added by the business.",
  am: "የካታሎጉን ንድፍ ለማሳየት የቀረበ ጊዜያዊ የናሙና ዝርዝር ነው። እውነተኛ የምርት ዝርዝሮች በንግዱ ባለቤት ይታከላሉ።",
  ti: "ንኣሰራርዓ ካታሎግ ንምርኣይ ዝቐረበ ግዚያዊ ናሙና ዝርዝር እዩ። ሓቀኛ ዝርዝራት ምርቲ ኣብ ቀረባ እዋን ይወሃብ።",
};

/** Built-in fallback only. These are not real ALEYNA products. */
export const sampleProducts: Product[] = [
  { id: "sample-1", slug: "sample-sofa", category: "sofas", name_en: "Sample Sofa", name_am: "ናሙና ሶፋ", name_ti: "ናሙና ሶፋ", description_en: SAMPLE_DESC.en, description_am: SAMPLE_DESC.am, description_ti: SAMPLE_DESC.ti, featured: true, available: true, order: 1, sample: true },
  { id: "sample-2", slug: "sample-dining-table", category: "dining", name_en: "Sample Dining Table", name_am: "ናሙና የመመገቢያ ጠረጴዛ", name_ti: "ናሙና ናይ መግቢ ጠረጴዛ", description_en: SAMPLE_DESC.en, description_am: SAMPLE_DESC.am, description_ti: SAMPLE_DESC.ti, featured: true, available: true, order: 2, sample: true },
  { id: "sample-3", slug: "sample-bed", category: "bedroom", name_en: "Sample Bed", name_am: "ናሙና አልጋ", name_ti: "ናሙና ዓራት", description_en: SAMPLE_DESC.en, description_am: SAMPLE_DESC.am, description_ti: SAMPLE_DESC.ti, featured: true, available: true, order: 3, sample: true },
  { id: "sample-4", slug: "sample-wardrobe", category: "wardrobes", name_en: "Sample Wardrobe", name_am: "ናሙና ቁምሳጥን", name_ti: "ናሙና ቁም ሳጥን", description_en: SAMPLE_DESC.en, description_am: SAMPLE_DESC.am, description_ti: SAMPLE_DESC.ti, featured: true, available: true, order: 4, sample: true },
];
