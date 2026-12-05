/**
 * English source dictionary. am.ts and ti.ts must have the same keys (enforced by TypeScript).
 * NOTE: am.ts and ti.ts are working drafts and need review by native speakers.
 * Value-strip and brand copy are positioning statements, not verified business claims.
 */
export const en = {
  meta: {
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
    eyebrow: "Custom Made", title: "Have a piece in mind?",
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
  comingSoon: {
    title: "This page is being built",
    body: "We are preparing this section. Please return soon, or go back to the home page.",
    back: "Back to home",
  },
};

export type Dictionary = typeof en;
