import type { Locale } from "@/i18n/config";

export type DesignFilter = "all" | "living" | "sofas" | "bedroom" | "dining" | "storage";

export type FurnitureDesignCopy = {
  navLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  madeToOrder: string;
  productionTimeToBeConfirmed: string;
  customizationText: string;
  noticeTitle: string;
  noticeText: string;
  conceptLabel: string;
  viewDesign: string;
  viewAll: string;
  resultCount: string;
  resultOne: string;
  emptyTitle: string;
  emptySearch: string;
  emptyCatalogue: string;
  filters: Record<DesignFilter, string>;
  backToDesigns: string;
  relatedTitle: string;
  designCode: string;
  requestTitle: string;
  requestText: string;
  form: {
    name: string;
    phone: string;
    dimensions: string;
    dimensionsPlaceholder: string;
    finish: string;
    notes: string;
    submit: string;
    required: string;
    unconfigured: string;
    contactLink: string;
    opening: string;
    intro: string;
    design: string;
    code: string;
  };
};

export const furnitureDesignCopy: Record<Locale, FurnitureDesignCopy> = {
  en: {
    navLabel: "Furniture Designs",
    eyebrow: "MADE TO ORDER",
    title: "Custom Furniture",
    description: "Explore ALEYNA’s custom furniture designs, made to order.",
    madeToOrder: "Made to order",
    productionTimeToBeConfirmed: "Production time to be confirmed",
    customizationText: "From the colour and material to the dimensions and finishing details, you can discuss your preferences with ALEYNA. Our team will review your requirements and confirm the final specifications before accepting your order.",
    noticeTitle: "Made-to-order, not ready stock",
    noticeText: "These design previews are examples. ALEYNA confirms production feasibility and the final price before accepting an order.",
    conceptLabel: "Design concept",
    viewDesign: "Explore design",
    viewAll: "Explore all designs",
    resultCount: "{count} designs",
    resultOne: "1 design",
    emptyTitle: "No designs found",
    emptySearch: "No designs match your search or selected category.",
    emptyCatalogue: "No made-to-order designs are available yet. Please check back soon.",
    filters: { all: "All designs", living: "Living room", sofas: "Sofas", bedroom: "Bedroom", dining: "Dining", storage: "Storage & Shelving" },
    backToDesigns: "Back to furniture designs",
    relatedTitle: "Related designs",
    designCode: "Design reference",
    requestTitle: "Request this design",
    requestText: "Send ALEYNA your preferred details. The team can review your request and confirm whether the design can be made to your requirements.",
    form: {
      name: "Your name", phone: "Phone number", dimensions: "Preferred dimensions (optional)", dimensionsPlaceholder: "e.g. room size or preferred width",
      finish: "Preferred colour or finish (optional)", notes: "Additional details", submit: "Request this design",
      required: "Please enter your name, phone number and a short message.",
      unconfigured: "ALEYNA's WhatsApp contact is not configured yet. Please use the contact page to reach the team.",
      contactLink: "Open contact page", opening: "Opening WhatsApp…", intro: "Made-to-order furniture design request",
      design: "Selected design", code: "Design reference",
    },
  },
  am: {
    navLabel: "የቤት ዕቃ ዲዛይኖች",
    eyebrow: "በትዕዛዝ የሚዘጋጅ",
    title: "በትዕዛዝ የሚዘጋጁ የቤት ዕቃዎች",
    description: "የአሌይናን በትዕዛዝ የሚዘጋጁ የቤት ዕቃ ዲዛይኖች ይመልከቱ።",
    madeToOrder: "በትዕዛዝ የሚዘጋጅ",
    productionTimeToBeConfirmed: "የማምረቻ ጊዜ ከአሌይና ጋር ይረጋገጣል",
    customizationText: "ከቁሳቁስ አይነትና ቀለም እስከ መጠንና የመጨረሻ አጨራረስ ድረስ፣ የሚፈልጉትን ዝርዝር ከአሌይና ጋር መወያየት ይችላሉ። ቡድናችን ፍላጎትዎን ገምግሞ ትዕዛዝዎን ከመቀበሉ በፊት የመጨረሻዎቹን ዝርዝሮች ያረጋግጣል።",
    noticeTitle: "በትዕዛዝ የሚዘጋጅ፣ በዝግጁ ክምችት የማይገኝ",
    noticeText: "እነዚህ ዲዛይኖች ምሳሌ ለማሳየት ብቻ ናቸው። ትዕዛዝዎን ከመቀበላችን በፊት ማምረት መቻሉንና የመጨረሻውን ዋጋ ከአሌይና ጋር እናረጋግጣለን።",
    conceptLabel: "የዲዛይን ሐሳብ", viewDesign: "ዲዛይኑን ይመልከቱ", viewAll: "ሁሉንም ዲዛይኖች ይመልከቱ",
    resultCount: "{count} ዲዛይኖች", resultOne: "1 ዲዛይን", emptyTitle: "ምንም ዲዛይኖች አልተገኙም",
    emptySearch: "ከፍለጋዎ ወይም ከተመረጠው ዓይነት ጋር የሚስማሙ ዲዛይኖች የሉም።",
    emptyCatalogue: "እስካሁን በትዕዛዝ የሚዘጋጁ ዲዛይኖች የሉም። እባክዎ ቆይተው ይመልከቱ።",
    filters: { all: "ሁሉም", living: "ሳሎን", sofas: "ሶፋዎች", bedroom: "መኝታ ቤት", dining: "የመመገቢያ ክፍል", storage: "ማከማቻ እና መደርደሪያ" },
    backToDesigns: "ወደ የቤት ዕቃ ዲዛይኖች ተመለስ", relatedTitle: "ተዛማጅ ዲዛይኖች", designCode: "የዲዛይን መለያ",
    requestTitle: "ይህን ዲዛይን ይጠይቁ", requestText: "የሚፈልጉትን ዝርዝር ለአሌይና ይላኩ። ቡድኑ ጥያቄዎን በመገምገም ዲዛይኑ እንደፍላጎትዎ ሊዘጋጅ እንደሚችል ያረጋግጣል።",
    form: { name: "ሙሉ ስም", phone: "ስልክ ቁጥር", dimensions: "የሚፈልጉት መጠን (አማራጭ)", dimensionsPlaceholder: "ለምሳሌ፦ የክፍሉ መጠን ወይም የሚፈልጉት ስፋት", finish: "የሚፈልጉት ቀለም ወይም አጨራረስ (አማራጭ)", notes: "ተጨማሪ ዝርዝር", submit: "ይህን ዲዛይን ይጠይቁ", required: "እባክዎ ስም፣ ስልክ ቁጥርና አጭር መልዕክት ያስገቡ።", unconfigured: "የአሌይና WhatsApp ግንኙነት ገና አልተዋቀረም። እባክዎ በግንኙነት ገጹ ቡድኑን ያግኙ።", contactLink: "የግንኙነት ገጽን ይክፈቱ", opening: "WhatsApp በመክፈት ላይ…", intro: "የቤት ዕቃ በትዕዛዝ ማሠራት ጥያቄ", design: "የተመረጠ ዲዛይን", code: "የዲዛይን መለያ" },
  },
  ti: {
    navLabel: "ንድፊ ኣቑሑት ገዛ",
    eyebrow: "ብትእዛዝ ዝዳሎ",
    title: "ብትእዛዝ ዝዳለዉ ኣቕሑ ገዛ",
    description: "ናይ ኣሌይና ብትእዛዝ ዝዳለዉ ንድፊ ኣቕሑ ገዛ ርኣዩ።",
    madeToOrder: "ብትእዛዝ ዝዳሎ",
    productionTimeToBeConfirmed: "ግዜ ምህርቲ ምስ ኣሌይና ይረጋገጽ",
    customizationText: "ካብ ዓይነት ንብረትን ሕብርን ክሳብ መጠንን ናይ መወዳእታ ኣጨራርሓን፡ ዝመረጽኩሞ ዝርዝር ምስ ኣሌይና ክትዘራረቡሉ ትኽእሉ። ጉጅለና ድሌትኩም ገምጊሙ፡ ትእዛዝኩም ቅድሚ ምቕባሉ ናይ መወዳእታ ዝርዝራት ከረጋግጽ እዩ።",
    noticeTitle: "ብትእዛዝ ዝስራሕ፣ ኣብ ክምችት ዘይርከብ",
    noticeText: "እዞም ንድፍታት ንኣብነት ጥራይ ዝቐረቡ እዮም። ትእዛዝኩም ቅድሚ ምቕባልና፡ እቲ ንድፊ ክስራሕ እንተኽኢሉን ናይ መወዳእታ ዋጋኡን ምስ ኣሌይና ነረጋግጽ።",
    conceptLabel: "ናይ ንድፊ ሓሳብ", viewDesign: "ንድፊ ርአዩ", viewAll: "ኩሎም ንድፍታት ርአዩ",
    resultCount: "{count} ንድፍታት", resultOne: "1 ንድፊ", emptyTitle: "ምንም ንድፊ ኣይተረኽበን",
    emptySearch: "ምስ ድልየትኩም ወይ ዝመረጽኩሞ ዓይነት ዝሰማማዕ ንድፊ የለን።",
    emptyCatalogue: "ክሳብ ሕጂ ብትእዛዝ ዝዳለዉ ንድፍታት የለዉን። በጃኹም ድሒርኩም ዳግማይ ርኣዩ።",
    filters: { all: "ኩሎም", living: "መንበሪ ክፍሊ", sofas: "ሶፋታት", bedroom: "መደቀሲ ክፍሊ", dining: "መመገቢ ክፍሊ", storage: "መዕቆሪን መደርደሪታትን" },
    backToDesigns: "ናብ ንድፊ ኣቑሑት ገዛ ተመለሱ", relatedTitle: "ተዛማዲ ንድፍታት", designCode: "መለለዪ ንድፊ",
    requestTitle: "ነዚ ንድፊ ሕተቱ", requestText: "ዝመረጽኩሞ ዝርዝር ንኣሌይና ስደዱ። ጉጅለና ሕቶኹም ገምጊሙ፡ እቲ ንድፊ ከም ድሌትኩም ክዳሎ እንተኽኢሉ ከረጋግጽ እዩ።",
    form: { name: "ሽምኩም", phone: "ቁጽሪ ስልኪ", dimensions: "ዝመረጽኩሞ ዓቐን (ኣማራጺ)", dimensionsPlaceholder: "ንኣብነት፦ ዓቐን ክፍሊ ወይ ዝመረጽኩሞ ስፍሓት", finish: "ዝመረጽኩሞ ሕብሪ ወይ ኣጨራርሓ (ኣማራጺ)", notes: "ተወሳኺ ዝርዝር", submit: "ነዚ ንድፊ ሕተቱ", required: "በጃኹም ሽም፣ ቁጽሪ ስልኪን ሓጺር መልእኽትን ኣእትዉ።", unconfigured: "ናይ አሌይና WhatsApp ርክብ ገና ኣይተዋቕረን። በጃኹም ብገጽ ርክብ ምስ ጉጅለ ተራኸቡ።", contactLink: "ገጽ ርክብ ክፈቱ", opening: "WhatsApp ይኽፈት ኣሎ…", intro: "ብትእዛዝ ኣቑሑት ገዛ ሕቶ", design: "ዝተመርጸ ንድፊ", code: "መለለዪ ንድፊ" },
  },
};
