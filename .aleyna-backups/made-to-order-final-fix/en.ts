/**
 * English source dictionary. am.ts and ti.ts must have the same keys (enforced by TypeScript).
 * NOTE: am.ts and ti.ts are working drafts and need review by native speakers.
 * Value-strip and brand copy are positioning statements, not verified business claims.
 */
export const en = {
  meta: {
    siteName: "ALEYNA Turkish Furniture",
    title: "ALEYNA Turkish Furniture | Premium Furniture in Mekelle, Tigray",
    description: "ALEYNA Turkish Furniture presents premium, thoughtfully chosen furniture for homes in Mekelle, Tigray, Ethiopia.",
  },
  brand: { name: "ALEYNA", tagline: "Turkish Furniture" },
  nav: {
    home: "Home", collections: "Collections", about: "About Us", custom: "Custom Made", contact: "Contact",
    search: "Search products", openMenu: "Open menu", closeMenu: "Close menu", mainNav: "Main navigation",
    skip: "Skip to main content", language: "Language",
  },
  hero: {
    titleLine1: "Crafted for",
    titleLine2: "Timeless Living",
    subtitle: "Premium furniture, thoughtfully chosen for comfort and elegance.",
    cta: "Explore Collections",
    ctaSecondary: "Contact Us",
    imageAlt: "Illustration of a living room with a sofa, wooden wall panel and floor lamp",
  },
  values: {
    label: "What we stand for",
    materials: "Premium Materials", design: "Elegant Designs", craft: "Quality Craftsmanship", custom: "Custom Solutions",
  },
  collections: {
    eyebrow: "Collections", title: "Furniture for every room",
    subtitle: "Browse by room or by type of furniture.", explore: "Explore", viewAll: "View all collections",
  },
  categories: {
    living: "Living Room", bedroom: "Bedroom", dining: "Dining Room", sofas: "Sofas",
    tables: "Tables", chairs: "Chairs", wardrobes: "Wardrobes", accessories: "Accessories",
  },
  featured: {
    eyebrow: "Featured", title: "Featured pieces",
    sampleNotice: "Temporary sample products shown as a design preview. The real catalogue will replace them.",
    sampleTag: "Sample", priceOnRequest: "Price on request", currency: "ETB",
    viewDetails: "View Details", inquire: "Inquire",
    inquiryText: "Hello ALEYNA, I would like to ask about:", viewAll: "View all products",
  },
  about: {
    eyebrow: "About ALEYNA", title: "Furniture chosen for the way you live",
    body: "ALEYNA Turkish Furniture presents elegant, comfortable furniture for homes in Mekelle, Tigray, Ethiopia.",
    body2: "From living rooms to bedrooms, we focus on pieces that bring comfort and a refined look to everyday life.",
    cta: "About Us", imageAlt: "Illustration of a furnished living room",
  },
  custom: {
    eyebrow: "Made to Order", title: "Have a piece in mind?",
    body: "Tell us your idea, the size of your space and the style you prefer. We will get in touch to discuss the options.",
    cta: "Contact Us", imageAlt: "Illustration of a chair with measurement lines",
  },
  contactCta: {
    title: "Let's find the right furniture for your home",
    body: "Send us a message or call to ask about our collections and custom pieces.",
    cta: "Contact Us", whatsapp: "Chat on WhatsApp",
  },
  footer: {
    about: "Premium furniture for homes in Mekelle, Tigray, Ethiopia.",
    explore: "Explore", collectionsTitle: "Collections", contactTitle: "Contact",
    location: "Mekelle, Tigray, Ethiopia", phone: "Phone", whatsapp: "WhatsApp", notConfigured: "Coming soon",
    languageTitle: "Language", socialTitle: "Social media", rights: "All rights reserved.",
  },
  common: { loading: "Loading…", tryAgain: "Try again", backHome: "Back to home", sample: "Sample", required: "required", optional: "optional" },
  notFound: { title: "Page not found", body: "The page you are looking for does not exist or may have moved.", cta: "Back to home" },
  errorPage: { title: "Something went wrong", body: "We could not load this page. Please try again.", retry: "Try again" },
  loadingState: { catalogue: "Loading products…" },
  catalogue: {
    eyebrow: "Collections", title: "Our Collections",
    subtitle: "Browse our furniture by category or search by name.",
    searchLabel: "Search products", searchPlaceholder: "Search by product name", filterLabel: "Filter by category", all: "All",
    resultCount: "{count} products", resultOne: "1 product",
    emptyTitle: "No products found", emptyBody: "Try a different search word or choose another category.", clearFilters: "Clear search",
    catalogueEmptyTitle: "No products yet", catalogueEmptyBody: "Products will appear here soon. Contact us to ask about available furniture.",
    errorTitle: "Could not load the catalogue", errorBody: "Please try again in a moment.",
  },
  product: {
    category: "Category", price: "Price", description: "Description", details: "Details",
    material: "Material", color: "Color", dimensions: "Dimensions", availability: "Availability",
    available: "Available", unavailable: "Currently unavailable",
    inquire: "Inquire About This Product", call: "Call Us", backToCollection: "Back to collections",
    noDescription: "A description for this product will be added soon.",
  },
  aboutPage: {
    eyebrow: "About Us", title: "About ALEYNA Turkish Furniture",
    intro: "ALEYNA Turkish Furniture is a furniture business in Mekelle, Tigray, Ethiopia.",
    p1: "We present furniture for living rooms, bedrooms, dining rooms and more, chosen for comfort and a refined look.",
    p2: "Customers can browse the collections online, then contact us to ask about a product or a custom piece.",
    highlightsTitle: "Our approach", ctaTitle: "Have a question?",
  },
  contactPage: {
    eyebrow: "Contact", title: "Contact Us",
    subtitle: "Ask about a product, request information or visit us in Mekelle.",
    infoTitle: "Contact details", addressLabel: "Address", hoursLabel: "Opening hours",
    formTitle: "Send us a message", formIntro: "Fill in the form and we will open WhatsApp with your message ready to send.",
  },
  customPage: {
    eyebrow: "Custom Made", title: "Custom Made Furniture",
    subtitle: "Describe the piece you have in mind and we will get in touch to discuss it.",
    stepsTitle: "How an inquiry works", step1: "Describe your idea", step2: "Share the size and style", step3: "We contact you to discuss the options",
    formTitle: "Custom furniture inquiry",
  },
  form: {
    name: "Full name", phone: "Phone number", message: "Message", messagePlaceholder: "How can we help?",
    furnitureType: "Type of furniture", furnitureTypeChoose: "Choose a type", other: "Other",
    dimensions: "Approximate dimensions (optional)", details: "Describe your idea", detailsPlaceholder: "Style, materials, colors, use…",
    send: "Send via WhatsApp",
    errors: { required: "Please fill in this field.", phone: "Enter a valid phone number.", tooShort: "Please write at least {min} characters.", chooseType: "Please choose a type." },
    status: {
      opening: "Opening WhatsApp with your message…",
      notConfigured: "WhatsApp contact is not set up yet, so the message could not be sent. Please try again later.",
      fixErrors: "Please correct the highlighted fields.",
    },
    whatsappIntro: "Hello ALEYNA, I would like to send an inquiry.",
  },
};

export type Dictionary = typeof en;
/** Locale files other than English may omit keys; missing or empty values fall back to English at runtime. */
export type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] };
