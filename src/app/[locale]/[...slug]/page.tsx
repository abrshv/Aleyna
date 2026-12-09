import { notFound } from "next/navigation";

/** Any unmatched path under a valid locale renders the localized 404 page (app/[locale]/not-found.tsx). */
export default function UnmatchedPath(): never {
  notFound();
}
