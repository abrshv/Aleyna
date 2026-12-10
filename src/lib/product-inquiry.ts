export type ProductInquiryLabels = {
  intro: string;
  productLabel: string;
  urlLabel: string;
  request: string;
};

/** Creates a localized, product-specific WhatsApp message without inventing business details. */
export function buildProductInquiryMessage(
  labels: ProductInquiryLabels,
  productName: string,
  productUrl: string,
): string {
  return [
    labels.intro,
    "",
    `${labels.productLabel}: ${productName}`,
    `${labels.urlLabel}: ${productUrl}`,
    labels.request,
  ].join("\n");
}

/** Builds a public product URL. Falls back to the locale path if the configured base URL is invalid. */
export function absoluteProductUrl(path: string, baseUrl: string): string {
  try {
    const parsed = new URL(baseUrl);
    if (parsed.protocol !== "https:" && parsed.hostname !== "localhost") return path;
    return new URL(path, parsed).toString();
  } catch {
    return path;
  }
}
