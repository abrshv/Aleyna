import type { DeepPartial, Dictionary } from "./en";

/** DRAFT Amharic translation: needs review by a native speaker before launch. */
export const am: DeepPartial<Dictionary> = {
  meta: {
    siteName: "አለይና የቱርክ የቤት ዕቃ",
    title: "አለይና የቱርክ የቤት ዕቃ | ዘመናዊ የቤት ዕቃ በመቀሌ፣ ትግራይ",
    description: "አለይና የቱርክ የቤት ዕቃ በመቀሌ፣ ትግራይ፣ ኢትዮጵያ ለሚገኙ ቤቶች በጥንቃቄ የተመረጡ ጥራት ያላቸው የቤት ዕቃዎችን ያቀርባል።",
  },
  brand: { name: "ALEYNA", tagline: "የቱርክ የቤት ዕቃ" },
  nav: {
    home: "መነሻ", collections: "ስብስቦች", about: "ስለ እኛ", custom: "በትዕዛዝ የሚሠራ", contact: "ያግኙን",
    search: "ምርቶችን ፈልግ", openMenu: "ምናሌ ክፈት", closeMenu: "ምናሌ ዝጋ", mainNav: "ዋና ምናሌ",
    skip: "ወደ ዋናው ይዘት ዝለል", language: "ቋንቋ",
  },
  hero: {
    titleLine1: "ለዘመን የማይሽር",
    titleLine2: "ምቹ ኑሮ",
    subtitle: "ለምቾትና ለውበት በጥንቃቄ የተመረጡ ጥራት ያላቸው የቤት ዕቃዎች።",
    cta: "ስብስቦችን ይመልከቱ",
    ctaSecondary: "ያግኙን",
    imageAlt: "ሶፋ፣ የእንጨት ግድግዳ ማስዋቢያና የወለል መብራት ያለው ሳሎን ምሳሌ",
  },
  values: {
    label: "የምንተማመንባቸው እሴቶች",
    materials: "ጥራት ያላቸው ቁሳቁሶች", design: "ውብ ዲዛይኖች", craft: "ጥራት ያለው ጥበብ", custom: "በፍላጎት የተበጁ መፍትሔዎች",
  },
  collections: {
    eyebrow: "ስብስቦች", title: "ለእያንዳንዱ ክፍል የቤት ዕቃ",
    subtitle: "በክፍል ወይም በየዓይነቱ ያስሱ።", explore: "ይመልከቱ", viewAll: "ሁሉንም ስብስቦች ይመልከቱ",
  },
  categories: {
    living: "ሳሎን", bedroom: "መኝታ ቤት", dining: "መመገቢያ ክፍል", sofas: "ሶፋዎች",
    tables: "ጠረጴዛዎች", chairs: "ወንበሮች", wardrobes: "ቁምሳጥኖች", accessories: "ማስዋቢያዎች",
  },
  featured: {
    eyebrow: "ተመራጭ", title: "ተመራጭ ምርቶች",
    sampleNotice: "ለዲዛይን ቅድመ እይታ የቀረቡ ጊዜያዊ የናሙና ምርቶች ናቸው። እውነተኛው ካታሎግ ይተካቸዋል።",
    sampleTag: "ናሙና", priceOnRequest: "ዋጋ በጥያቄ", currency: "ብር",
    viewDetails: "ዝርዝር ይመልከቱ", inquire: "ይጠይቁ",
    inquiryText: "ሰላም አለይና፣ ስለዚህ ምርት መጠየቅ እፈልጋለሁ፦", viewAll: "ሁሉንም ምርቶች ይመልከቱ",
  },
  about: {
    eyebrow: "ስለ አለይና", title: "ለአኗኗርዎ የተመረጠ የቤት ዕቃ",
    body: "አለይና የቱርክ የቤት ዕቃ በመቀሌ፣ ትግራይ፣ ኢትዮጵያ ለሚገኙ ቤቶች ውብና ምቹ የቤት ዕቃዎችን ያቀርባል።",
    body2: "ከሳሎን እስከ መኝታ ቤት፣ ለዕለት ተዕለት ሕይወት ምቾትና ማራኪ ገጽታ የሚሰጡ ዕቃዎች ላይ እናተኩራለን።",
    cta: "ስለ እኛ", imageAlt: "የተሟላ ሳሎን ምሳሌ",
  },
  custom: {
    eyebrow: "በትዕዛዝ የሚሠራ", title: "በአእምሮዎ ያለ ዕቃ አለ?",
    body: "ሐሳብዎን፣ የቦታዎን መጠንና የሚመርጡትን ዘይቤ ይንገሩን። አማራጮቹን ለመወያየት እናነጋግርዎታለን።",
    cta: "ያግኙን", imageAlt: "የመለኪያ መስመሮች ያሉት ወንበር ምሳሌ",
  },
  contactCta: {
    title: "ለቤትዎ ትክክለኛውን የቤት ዕቃ አብረን እንፈልግ",
    body: "ስለ ስብስቦቻችንና በትዕዛዝ ስለሚሠሩ ዕቃዎች ለመጠየቅ መልእክት ይላኩ ወይም ይደውሉ።",
    cta: "ያግኙን", whatsapp: "በዋትስአፕ ያውሩን",
  },
  footer: {
    about: "በመቀሌ፣ ትግራይ፣ ኢትዮጵያ ለሚገኙ ቤቶች ጥራት ያለው የቤት ዕቃ።",
    explore: "ያስሱ", collectionsTitle: "ስብስቦች", contactTitle: "ያግኙን",
    location: "መቀሌ፣ ትግራይ፣ ኢትዮጵያ", phone: "ስልክ", whatsapp: "ዋትስአፕ", notConfigured: "በቅርቡ ይታከላል",
    languageTitle: "ቋንቋ", socialTitle: "ማኅበራዊ ሚዲያ", rights: "መብቱ በሕግ የተጠበቀ ነው።",
  },
  common: { loading: "በመጫን ላይ…", tryAgain: "እንደገና ሞክር", backHome: "ወደ መነሻ ተመለስ", sample: "ናሙና", required: "አስፈላጊ", optional: "አማራጭ" },
  notFound: { title: "ገጹ አልተገኘም", body: "የፈለጉት ገጽ የለም ወይም ቦታው ተቀይሯል።", cta: "ወደ መነሻ ተመለስ" },
  errorPage: { title: "የሆነ ችግር ተፈጥሯል", body: "ይህን ገጽ መጫን አልተቻለም። እባክዎ እንደገና ይሞክሩ።", retry: "እንደገና ሞክር" },
  loadingState: { catalogue: "ምርቶች በመጫን ላይ…" },
  catalogue: {
    eyebrow: "ስብስቦች", title: "ስብስቦቻችን",
    subtitle: "የቤት ዕቃዎቻችንን በምድብ ይመልከቱ ወይም በስም ይፈልጉ።",
    searchLabel: "ምርቶችን ፈልግ", searchPlaceholder: "በምርት ስም ፈልግ", filterLabel: "በምድብ አጣራ", all: "ሁሉም",
    resultCount: "{count} ምርቶች", resultOne: "1 ምርት",
    emptyTitle: "ምንም ምርት አልተገኘም", emptyBody: "ሌላ የፍለጋ ቃል ይሞክሩ ወይም ሌላ ምድብ ይምረጡ።", clearFilters: "ፍለጋውን አጽዳ",
    catalogueEmptyTitle: "እስካሁን ምርቶች የሉም", catalogueEmptyBody: "ምርቶች በቅርቡ እዚህ ይታያሉ። ስለሚገኙ የቤት ዕቃዎች ለመጠየቅ ያግኙን።",
    errorTitle: "ካታሎጉን መጫን አልተቻለም", errorBody: "እባክዎ ከጥቂት ጊዜ በኋላ እንደገና ይሞክሩ።",
  },
  product: {
    category: "ምድብ", price: "ዋጋ", description: "መግለጫ", details: "ዝርዝር",
    material: "ቁሳቁስ", color: "ቀለም", dimensions: "መጠን", availability: "ተገኝነት",
    available: "ይገኛል", unavailable: "አሁን አይገኝም",
    inquire: "ስለዚህ ምርት ይጠይቁ", call: "ይደውሉልን", backToCollection: "ወደ ስብስቦች ተመለስ",
    noDescription: "የዚህ ምርት መግለጫ በቅርቡ ይታከላል።",
  },
  aboutPage: {
    eyebrow: "ስለ እኛ", title: "ስለ አለይና የቱርክ የቤት ዕቃ",
    intro: "አለይና የቱርክ የቤት ዕቃ በመቀሌ፣ ትግራይ፣ ኢትዮጵያ የሚገኝ የቤት ዕቃ ንግድ ነው።",
    p1: "ለሳሎን፣ ለመኝታ ቤት፣ ለመመገቢያ ክፍልና ለሌሎችም ክፍሎች ለምቾትና ለውብ ገጽታ የተመረጡ የቤት ዕቃዎችን እናቀርባለን።",
    p2: "ደንበኞች ስብስቦቹን በድረ ገጹ ማየት፣ ከዚያም ስለ አንድ ምርት ወይም በትዕዛዝ ስለሚሠራ ዕቃ ሊያገኙን ይችላሉ።",
    highlightsTitle: "አመለካከታችን", ctaTitle: "ጥያቄ አለዎት?",
  },
  contactPage: {
    eyebrow: "ያግኙን", title: "ያግኙን",
    subtitle: "ስለ አንድ ምርት ይጠይቁ፣ መረጃ ይጠይቁ ወይም በመቀሌ ይጎብኙን።",
    infoTitle: "የመገናኛ መረጃ", addressLabel: "አድራሻ", hoursLabel: "የሥራ ሰዓት",
    formTitle: "መልእክት ይላኩልን", formIntro: "ቅጹን ይሙሉ፤ መልእክትዎ ተዘጋጅቶ ዋትስአፕ እንከፍትልዎታለን።",
  },
  customPage: {
    eyebrow: "በትዕዛዝ የሚሠራ", title: "በትዕዛዝ የሚሠራ የቤት ዕቃ",
    subtitle: "በአእምሮዎ ያለውን ዕቃ ይግለጹ፤ ለመወያየት እናነጋግርዎታለን።",
    stepsTitle: "ጥያቄ እንዴት ይሠራል", step1: "ሐሳብዎን ይግለጹ", step2: "መጠንና ዘይቤ ይንገሩን", step3: "አማራጮችን ለመወያየት እናነጋግርዎታለን",
    formTitle: "በትዕዛዝ ለሚሠራ ዕቃ ጥያቄ",
  },
  form: {
    name: "ሙሉ ስም", phone: "ስልክ ቁጥር", message: "መልእክት", messagePlaceholder: "እንዴት ልንረዳዎ እንችላለን?",
    furnitureType: "የቤት ዕቃ ዓይነት", furnitureTypeChoose: "ዓይነት ይምረጡ", other: "ሌላ",
    dimensions: "ግምታዊ መጠን (አማራጭ)", details: "ሐሳብዎን ይግለጹ", detailsPlaceholder: "ዘይቤ፣ ቁሳቁስ፣ ቀለም፣ አጠቃቀም…",
    send: "በዋትስአፕ ላክ",
    errors: { required: "እባክዎ ይህን መስክ ይሙሉ።", phone: "ትክክለኛ ስልክ ቁጥር ያስገቡ።", tooShort: "እባክዎ ቢያንስ {min} ፊደላት ይጻፉ።", chooseType: "እባክዎ ዓይነት ይምረጡ።" },
    status: {
      opening: "መልእክትዎን በዋትስአፕ በመክፈት ላይ…",
      notConfigured: "የዋትስአፕ አድራሻ ገና አልተዘጋጀም፤ ስለዚህ መልእክቱን መላክ አልተቻለም። እባክዎ ቆይተው ይሞክሩ።",
      fixErrors: "እባክዎ ምልክት የተደረገባቸውን መስኮች ያስተካክሉ።",
    },
    whatsappIntro: "ሰላም አለይና፣ ጥያቄ መላክ እፈልጋለሁ።",
  },
};
