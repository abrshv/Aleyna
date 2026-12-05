import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

/** Honest placeholder for navigation targets built in later phases. Unknown paths still 404. */
const plannedPages = ["collections", "about", "custom-made", "contact"];

export default async function PlannedPage({ params }: { params: Promise<{ locale: string; slug: string[] }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !plannedPages.includes(slug[0])) notFound();
  const { comingSoon } = getDictionary(locale);
  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="font-display text-4xl text-charcoal">{comingSoon.title}</h1>
      <p className="mt-4 text-charcoal/75">{comingSoon.body}</p>
      <Link href={`/${locale}`} className="mt-8 inline-block rounded-ui bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark">
        {comingSoon.back}
      </Link>
    </section>
  );
}
