import type { MetadataRoute } from "next";
import { business } from "@/config/business";

function siteOrigin(): string {
  try {
    const configured = new URL(business.siteUrl);
    if (configured.protocol === "https:" || configured.hostname === "localhost") {
      return configured.origin;
    }
  } catch {
    // Use the configured public Netlify site only as a safe fallback.
  }
  return "https://aleyna3.netlify.app";
}

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteOrigin()}/sitemap.xml`,
  };
}
