import type { Locale } from "@/i18n/config";

/** Extra UI copy added in Phase 5. Keep all three languages in sync. */
export const phase5Labels: Record<Locale, {
  catalogue: {
    sortLabel: string;
    sortRecommended: string;
    sortFeatured: string;
    sortNameAsc: string;
    sortNameDesc: string;
    sortCustomOrder: string;
  };
  product: { inquiryProduct: string; inquiryUrl: string; inquiryRequest: string; relatedTitle: string };
  contact: { openMaps: string };
  form: {
    preferredLanguage: string;
  };
}> = {
  en: {
    catalogue: {
      sortLabel: "Sort products",
      sortRecommended: "Recommended",
      sortFeatured: "Featured",
      sortNameAsc: "Name: A to Z",
      sortNameDesc: "Name: Z to A",
      sortCustomOrder: "Custom Order",
    },
    product: {
      inquiryProduct: "Product",
      inquiryUrl: "Product page",
      inquiryRequest: "I would like to know more about this product, including its availability and details.",
      relatedTitle: "You may also like",
    },
    contact: { openMaps: "Open location in Google Maps" },
    form: {
      preferredLanguage: "Preferred language for the reply",
    },
  },
  am: {
    catalogue: {
      sortLabel: "ምርቶችን ደርድር",
      sortRecommended: "የሚመከሩ",
      sortFeatured: "ተመርጠው የቀረቡ",
      sortNameAsc: "ስም፦ ከ A እስከ Z",
      sortNameDesc: "ስም፦ ከ Z እስከ A",
      sortCustomOrder: "በተወሰነ ቅደም ተከተል",
    },
    product: {
      inquiryProduct: "ምርት",
      inquiryUrl: "የምርቱ ድረ-ገጽ",
      inquiryRequest: "ስለዚህ ዕቃ የበለጠ መረጃ፣ መገኘቱንና ዝርዝሮቹን ማወቅ እፈልጋለሁ።",
      relatedTitle: "እነዚህንም ሊወዷቸው ይችላሉ",
    },
    contact: { openMaps: "በGoogle Maps አቅጣጫ ይመልከቱ" },
    form: {
      preferredLanguage: "መልስ የሚፈልጉበት ቋንቋ",
    },
  },
  ti: {
    catalogue: {
      sortLabel: "ምርታት ደርድሩ",
      sortRecommended: "ዝተመርጹ",
      sortFeatured: "ፍሉይ ተመሪጾም ዝቐረቡ",
      sortNameAsc: "ስም፦ ካብ A ክሳብ Z",
      sortNameDesc: "ስም፦ ካብ Z ክሳብ A",
      sortCustomOrder: "ብዝተወሰነ ቅደም ተኸተል",
    },
    product: {
      inquiryProduct: "ምርቲ",
      inquiryUrl: "ገጽ እቲ ምርቲ",
      inquiryRequest: "ብዛዕባ እዚ ምርቲ፡ ምህላዉን ዝርዝር ሓበሬታኡን ክፈልጥ ደሊ ኣለኹ።",
      relatedTitle: "እዞም ምርታት እውን ክትፈትዉዎም ትኽእሉ ኢኹም",
    },
    contact: { openMaps: "ኣብ Google Maps ኣንፈት ርኣዩ" },
    form: {
      preferredLanguage: "መልሲ ክትረኽቡሉ እትደልዩ ቋንቋ",
    },
  },
};
