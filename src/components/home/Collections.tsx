import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/locales/en";
import { getCategories } from "@/data/catalogue";
import { categoryLabel } from "@/lib/sheets/normalize";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SitePhoto } from "@/components/ui/SitePhoto";
export async function Collections({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { collections: c, categories: names } = dict;
  const catalogueCategories = await getCategories();
  const singleCategory = catalogueCategories.length === 1;
  return (
    <section className="mx-auto max-w-site px-5 py-14 lg:px-8 lg:py-20">
      <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
        <Link href={`/${locale}/collections`} className="inline-flex items-center gap-2 border-b border-charcoal pb-1 text-xs font-semibold uppercase tracking-[0.14em] hover:text-brand hover:border-brand">
          {c.viewAll}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Reveal>
      <ul className={`mt-8 grid gap-x-4 gap-y-8 sm:gap-x-6 ${singleCategory ? "grid-cols-1" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"}`}>
        {catalogueCategories.map((category, index) => (
          <li key={category.key} className={singleCategory ? "w-full max-w-sm" : undefined}>
            <Reveal delay={(index % 4) * 70}>
              <Link href={`/${locale}/collections/${category.slug}`} className="group block">
                <div className="overflow-hidden rounded-card">
                  <SitePhoto slot={`category-${category.key}`} src={category.imageUrl} alt={categoryLabel(category, locale, names[category.key])} scene={category.scene} sizes="(min-width:1024px) 300px, 50vw" className="aspect-[4/5] transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 border-b border-stone pb-3 transition-colors duration-300 group-hover:border-brand">
                  <h3 className="font-display text-lg text-charcoal sm:text-xl">{categoryLabel(category, locale, names[category.key])}</h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-walnut transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" aria-hidden="true" />
                </div>
                <span className="sr-only">{c.explore}</span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
