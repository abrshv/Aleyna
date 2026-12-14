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
  product: { inquiryProduct: string; inquiryUrl: string; inquiryRequest: string; whatsappNotConfigured: string; relatedTitle: string };
  contact: { openMaps: string };
  form: {
    preferredLanguage: string;
    referenceImage: string;
    referenceImageHelp: string;
    referenceImageTooLarge: string;
    referenceImageType: string;
    attachImageInWhatsApp: string;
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
      whatsappNotConfigured: "WhatsApp contact is not configured yet. Please use the Contact page to reach the business.",
      relatedTitle: "You may also like",
    },
    contact: { openMaps: "Open location in Google Maps" },
    form: {
      preferredLanguage: "Preferred language for the reply",
      referenceImage: "Reference image",
      referenceImageHelp: "Optional. Choose an image up to 5 MB. The website will not upload it. After WhatsApp opens, attach the image manually in the chat.",
      referenceImageTooLarge: "The image must be 5 MB or smaller.",
      referenceImageType: "Please choose an image file.",
      attachImageInWhatsApp: "Please attach the selected reference image in WhatsApp. It has not been uploaded by this website.",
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
      whatsappNotConfigured: "የዋትስአፕ አድራሻ ገና አልተዋቀረም። ንግዱን ለማግኘት እባክዎ የእውቂያ ገጹን ይጠቀሙ።",
      relatedTitle: "እነዚህንም ሊወዱ ይችላሉ",
    },
    contact: { openMaps: "በGoogle Maps ላይ አካባቢውን ይክፈቱ" },
    form: {
      preferredLanguage: "መልስ የሚፈልጉበት ቋንቋ",
      referenceImage: "ማጣቀሻ ምስል",
      referenceImageHelp: "አማራጭ ነው። እስከ 5 MB የሚደርስ ምስል ይምረጡ። ድረ-ገጹ ምስሉን አይልክም። ዋትስአፕ ከተከፈተ በኋላ ምስሉን በውይይቱ ውስጥ እራስዎ ያያይዙ።",
      referenceImageTooLarge: "የምስሉ መጠን 5 MB ወይም ከዚያ በታች መሆን አለበት።",
      referenceImageType: "እባክዎ የምስል ፋይል ይምረጡ።",
      attachImageInWhatsApp: "እባክዎ የመረጡትን ማጣቀሻ ምስል በዋትስአፕ ውይይት ውስጥ ያያይዙ። በዚህ ድረ-ገጽ አልተላከም።",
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
      whatsappNotConfigured: "ናይ ዋትስኣፕ መራኸቢ ገና ኣይተዳለወን። ንንግዲ ንምርካብ በጃኹም ናይ መራኸቢ ገጽ ተጠቐሙ።",
      relatedTitle: "እዚኦም'ውን ክትፈትዉ ትኽእሉ ኢኹም",
    },
    contact: { openMaps: "ኣብ Google Maps እቲ ቦታ ክፈቱ" },
    form: {
      preferredLanguage: "መልሲ ክትረኽቡሉ እትደልዩ ቋንቋ",
      referenceImage: "መወከሲ ስእሊ",
      referenceImageHelp: "ኣማራጺ እዩ። ክሳብ 5 MB ዝኸውን ስእሊ ምረጹ። እቲ ዌብሳይት ነቲ ስእሊ ኣይሰዶን እዩ። ዋትስኣፕ ምስ ተኸፍተ ኣብቲ ዕላል ባዕልኹም ኣተሓሕዙዎ።",
      referenceImageTooLarge: "ዓቐን እቲ ስእሊ 5 MB ወይ ካብኡ ንታሕቲ ክኸውን ኣለዎ።",
      referenceImageType: "በጃኹም ናይ ስእሊ ፋይል ምረጹ።",
      attachImageInWhatsApp: "በጃኹም ነቲ ዝመረጽኩሞ መወከሲ ስእሊ ኣብ ዋትስኣፕ ዕላል ኣተሓሕዙ። ብእዚ ዌብሳይት ኣይተሰደደን።",
    },
  },
};
