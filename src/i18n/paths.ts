import { isLocale, type Locale } from "./config";

/** "/en/collections/sofas" + "am" -> "/am/collections/sofas". Keeps the equivalent page. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length && isLocale(parts[0])) parts.shift();
  return `/${[target, ...parts].join("/")}`;
}
