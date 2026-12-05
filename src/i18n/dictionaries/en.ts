/**
 * English source dictionary. Amharic (am.ts) and Tigrinya (ti.ts) must have the same keys.
 * NOTE: am.ts and ti.ts are working drafts and need review by native speakers.
 */
export const en = {
  meta: {
    title: "ALEYNA Turkish Furniture | Premium Furniture in Mekelle, Tigray",
    description:
      "ALEYNA Turkish Furniture presents premium, thoughtfully designed furniture for homes in Mekelle, Tigray, Ethiopia.",
  },
  brand: { name: "ALEYNA", tagline: "Turkish Furniture" },
  nav: {
    home: "Home",
    collections: "Collections",
    about: "About Us",
    custom: "Custom Made",
    contact: "Contact",
    search: "Search products",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNav: "Main navigation",
    skip: "Skip to main content",
    language: "Language",
  },
  hero: {
    titleLine1: "Crafted for",
    titleLine2: "Timeless Living",
    subtitle: "Premium furniture, thoughtfully designed for comfort and elegance.",
    cta: "Explore Collections",
    imageAlt: "Illustration of a modern living room with a sofa and wooden coffee table",
  },
  values: {
    label: "What we stand for",
    materials: "Premium Materials",
    craft: "Expert Craftsmanship",
    design: "Timeless Design",
    custom: "Custom Solutions",
  },
  footer: {
    about: "Premium furniture for homes in Mekelle, Tigray, Ethiopia.",
    explore: "Explore",
    contactTitle: "Contact",
    location: "Mekelle, Tigray, Ethiopia",
    phone: "Phone",
    whatsapp: "WhatsApp",
    notConfigured: "Coming soon",
    rights: "All rights reserved.",
    reviewNote: "",
  },
  comingSoon: {
    title: "This page is being built",
    body: "We are preparing this section. Please return soon, or go back to the home page.",
    back: "Back to home",
  },
};

export type Dictionary = typeof en;
