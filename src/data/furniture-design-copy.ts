import type { Locale } from "@/i18n/config";

export type DesignFilter = "all" | "living" | "sofas" | "bedroom" | "dining" | "storage";

export type FurnitureDesignCopy = {
  navLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  madeToOrder: string;
  stepsTitle: string;
  steps: [string, string, string];
  noticeTitle: string;
  noticeText: string;
  conceptLabel: string;
  viewDesign: string;
  viewAll: string;
  filters: Record<DesignFilter, string>;
  backToDesigns: string;
  relatedTitle: string;
  designCode: string;
  requestTitle: string;
  requestText: string;
  specificationsTitle: string;
  specificationsText: string;
  form: {
    name: string;
    phone: string;
    dimensions: string;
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
    description: "Explore furniture design concepts and request the pieces you would like ALEYNA to make. Share your preferred dimensions, colours and finishes, then discuss the details with the team.",
    madeToOrder: "Made to order",
    stepsTitle: "From design to your home",
    steps: ["Choose a design", "Share your preferred size and finish", "ALEYNA reviews your request and confirms the quotation and production details"],
    noticeTitle: "Made-to-order, not ready stock",
    noticeText: "These design previews are illustrative. Final dimensions, materials, finishes and production feasibility are confirmed with ALEYNA before an order is accepted.",
    conceptLabel: "Design concept",
    viewDesign: "Explore design",
    viewAll: "Explore all designs",
    filters: { all: "All designs", living: "Living room", sofas: "Sofas", bedroom: "Bedroom", dining: "Dining", storage: "Storage" },
    backToDesigns: "Back to furniture designs",
    relatedTitle: "Related designs",
    designCode: "Design reference",
    requestTitle: "Request this design",
    requestText: "Send ALEYNA your preferred details. The team can review your request and confirm whether the design can be made to your requirements.",
    specificationsTitle: "Discuss your specifications",
    specificationsText: "Dimensions, materials, colours and other details are discussed and confirmed before production.",
    form: {
      name: "Your name", phone: "Phone number", dimensions: "Preferred dimensions (optional)",
      finish: "Preferred colour or finish (optional)", notes: "Additional details", submit: "Request this design",
      required: "Please enter your name, phone number and a short message.",
      unconfigured: "ALEYNA's WhatsApp contact is not configured yet. Please use the contact page to reach the team.",
      contactLink: "Open contact page", opening: "Opening WhatsApp…", intro: "Made-to-order furniture design request",
      design: "Selected design", code: "Design reference",
    },
  },
  am: {
    navLabel: "የቤት ዕቃ ዲዛይኖች",
    eyebrow: "በትዕዛዝ የሚሠራ",
    title: "በትዕዛዝ የሚሠሩ የቤት ዕቃዎች",
    description: "ALEYNA እንዲያዘጋጅልዎ የሚፈልጉትን የቤት ዕቃ ዲዛይኖች ይመልከቱ። የሚፈልጉትን መጠን፣ ቀለምና ጨርቅ ያጋሩ፣ ከዚያም ዝርዝሩን ከቡድኑ ጋር ይወያዩ።",
    madeToOrder: "በትዕዛዝ የሚዘጋጅ",
    stepsTitle: "ከዲዛይን እስከ ቤትዎ",
    steps: ["ዲዛይን ይምረጡ", "የሚፈልጉትን መጠንና ጨርቅ ያጋሩ", "ALEYNA ጥያቄዎን በመገምገም ዋጋና የሥራ ዝርዝር ያረጋግጣል"],
    noticeTitle: "በትዕዛዝ የሚሠራ፣ በመደብር የተዘጋጀ አይደለም",
    noticeText: "እነዚህ የዲዛይን ምሳሌዎች ለማሳያ ናቸው። የመጨረሻ መጠን፣ ቁሳቁስ፣ ቀለም፣ ዋጋና የማምረት አቅም ትዕዛዝ ከመቀበሉ በፊት ከALEYNA ጋር ይረጋገጣሉ።",
    conceptLabel: "የዲዛይን ሐሳብ", viewDesign: "ዲዛይኑን ይመልከቱ", viewAll: "ሁሉንም ዲዛይኖች ይመልከቱ",
    filters: { all: "ሁሉም", living: "ሳሎን", sofas: "ሶፋዎች", bedroom: "መኝታ ቤት", dining: "የመመገቢያ ክፍል", storage: "ማከማቻ" },
    backToDesigns: "ወደ የቤት ዕቃ ዲዛይኖች ተመለስ", relatedTitle: "ተዛማጅ ዲዛይኖች", designCode: "የዲዛይን መለያ",
    requestTitle: "ይህን ዲዛይን ይጠይቁ", requestText: "የሚፈልጉትን ዝርዝር ለALEYNA ይላኩ። ቡድኑ ጥያቄዎን በመገምገም ዲዛይኑ እንደፍላጎትዎ ሊዘጋጅ እንደሚችል ያረጋግጣል።",
    specificationsTitle: "የሚፈልጉትን ዝርዝር ይወያዩ", specificationsText: "መጠን፣ ቁሳቁስ፣ ቀለምና ሌሎች ዝርዝሮች ምርት ከመጀመሩ በፊት ይወሰናሉ።",
    form: { name: "ሙሉ ስም", phone: "ስልክ ቁጥር", dimensions: "የሚፈልጉት መጠን (አማራጭ)", finish: "የሚፈልጉት ቀለም/ጨርቅ (አማራጭ)", notes: "ተጨማሪ ዝርዝር", submit: "ይህን ዲዛይን ይጠይቁ", required: "እባክዎ ስም፣ ስልክ ቁጥርና አጭር መልዕክት ያስገቡ።", unconfigured: "የALEYNA WhatsApp ግንኙነት ገና አልተዋቀረም። እባክዎ በግንኙነት ገጹ ቡድኑን ያግኙ።", contactLink: "የግንኙነት ገጽን ይክፈቱ", opening: "WhatsApp በመክፈት ላይ…", intro: "የቤት ዕቃ በትዕዛዝ ማሠራት ጥያቄ", design: "የተመረጠ ዲዛይን", code: "የዲዛይን መለያ" },
  },
  ti: {
    navLabel: "ንድፊ ኣቑሑት ገዛ",
    eyebrow: "ብትእዛዝ ዝዳሎ",
    title: "ብትእዛዝ ዝስርሑ ኣቑሑት ገዛ",
    description: "ALEYNA ክሰርሖ እትደልዩዎ ንድፍታት ኣቑሑት ገዛ ተመልከቱ። ዝመረጽኩሞ መጠን፣ ሕብሪን ኣጨራርሓን ኣካፍሉ፣ ድሕሪኡ ዝርዝሩ ምስ ጉጅለ ዘትዩ።",
    madeToOrder: "ብትእዛዝ ዝዳሎ",
    stepsTitle: "ካብ ንድፊ ናብ ገዛኹም",
    steps: ["ንድፊ ምረጹ", "ዝመረጽኩሞ መጠንን ኣጨራርሓን ኣካፍሉ", "ALEYNA ሕቶኹም ገምጊሙ ዋጋን ዝርዝር ምህርትን የረጋግጽ"],
    noticeTitle: "ብትእዛዝ ዝስራሕ፣ ኣብ ስቶክ ዘይኮነ",
    noticeText: "እዞም ቅድመ-ርእይቶታት ንምሳሌ እዮም። መወዳእታ መጠን፣ ንብረት፣ ሕብሪ፣ ዋጋን ክእለት ምህርትን ትእዛዝ ቅድሚ ምቕባሉ ምስ ALEYNA ይረጋገጹ።",
    conceptLabel: "ናይ ንድፊ ሓሳብ", viewDesign: "ንድፊ ርአዩ", viewAll: "ኩሎም ንድፍታት ርአዩ",
    filters: { all: "ኩሎም", living: "መንበሪ ክፍሊ", sofas: "ሶፋታት", bedroom: "መደቀሲ ክፍሊ", dining: "መመገቢ ክፍሊ", storage: "መኽዘን" },
    backToDesigns: "ናብ ንድፊ ኣቑሑት ገዛ ተመለሱ", relatedTitle: "ተዛማዲ ንድፍታት", designCode: "መለለዪ ንድፊ",
    requestTitle: "ነዚ ንድፊ ሕተቱ", requestText: "ዝመረጽኩሞ ዝርዝር ንALEYNA ስደዱ። ጉጅለ ሕቶኹም ገምጊሙ እቲ ንድፊ ከም ድሌትኩም ክስራሕ እንተኽኢሉ የረጋግጽ።",
    specificationsTitle: "ዝርዝር መግለጺኹም ዘትዩ", specificationsText: "መጠን፣ ንብረት፣ ሕብሪን ካልኦት ዝርዝራትን ቅድሚ ምህርቲ ይረጋገጹ።",
    form: { name: "ሽምኩም", phone: "ቁጽሪ ስልኪ", dimensions: "ዝመረጽኩሞ መጠን (ኣማራጺ)", finish: "ዝመረጽኩሞ ሕብሪ/ኣጨራርሓ (ኣማራጺ)", notes: "ተወሳኺ ዝርዝር", submit: "ነዚ ንድፊ ሕተቱ", required: "በጃኹም ሽም፣ ቁጽሪ ስልኪን ሓጺር መልእኽትን ኣእትዉ።", unconfigured: "ናይ ALEYNA WhatsApp ርክብ ገና ኣይተዋቕረን። በጃኹም ብገጽ ርክብ ምስ ጉጅለ ተራኸቡ።", contactLink: "ገጽ ርክብ ክፈቱ", opening: "WhatsApp ይኽፈት ኣሎ…", intro: "ብትእዛዝ ኣቑሑት ገዛ ሕቶ", design: "ዝተመርጸ ንድፊ", code: "መለለዪ ንድፊ" },
  },
};
