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
      sortRecommended: "የተመከረ",
      sortFeatured: "ተለይተው የቀረቡ",
      sortNameAsc: "ስም፦ ከ A እስከ Z",
      sortNameDesc: "ስም፦ ከ Z እስከ A",
      sortCustomOrder: "በተበጀ ቅደም ተከተል",
    },
    product: {
      inquiryProduct: "ምርት",
      inquiryUrl: "የምርቱ ድረ-ገጽ",
      inquiryRequest: "ስለዚህ ምርት ተጨማሪ መረጃ፣ መገኘቱን እና ዝርዝሩን ማወቅ እፈልጋለሁ።",
      relatedTitle: "እነዚህንም ሊወዱ ይችላሉ",
    },
    contact: { openMaps: "በGoogle Maps ላይ አካባቢውን ይክፈቱ" },
    form: {
      preferredLanguage: "መልስ የሚፈልጉበት ቋንቋ",
    },
  },
  ti: {
    catalogue: {
      sortLabel: "ምርታት ደርድሩ",
      sortRecommended: "ዝተመከረ",
      sortFeatured: "ፍሉይ ተመሪጾም ዝቐረቡ",
      sortNameAsc: "ስም፦ ካብ A ክሳብ Z",
      sortNameDesc: "ስም፦ ካብ Z ክሳብ A",
      sortCustomOrder: "ብተመደበ ቅደም ተኸተል",
    },
    product: {
      inquiryProduct: "ምርቲ",
      inquiryUrl: "ገጽ እቲ ምርቲ",
      inquiryRequest: "ብዛዕባ እዚ ምርቲ፣ ተረኺቡ እንተሎን ዝርዝሩን ተወሳኺ ሓበሬታ ክፈልጥ ደሊ ኣለኹ።",
      relatedTitle: "እዚኦም'ውን ክትፈትዉ ትኽእሉ ኢኹም",
    },
    contact: { openMaps: "ኣብ Google Maps እቲ ቦታ ክፈቱ" },
    form: {
      preferredLanguage: "መልሲ ክትረኽቡሉ እትደልዩ ቋንቋ",
    },
  },
};
