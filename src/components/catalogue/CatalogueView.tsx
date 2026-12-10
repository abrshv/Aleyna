import Link from "next/link";
import { getCatalogueData } from "@/data/catalogue";
import type { CategoryKey } from "@/data/categories";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/locales/en";
import { categoryLabel } from "@/lib/sheets/normalize";
import { PageHeader } from "@/components/ui/PageHeader";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { StatePanel } from "@/components/ui/StatePanel";
import { CatalogueBrowser } from "./CatalogueBrowser";

/** Collection page. Categories and products come from one cached Google Sheets request. */
export async function CatalogueView({ locale, dict, active }: { locale: Locale; dict: Dictionary; active?: CategoryKey }) {
  const c = dict.catalogue;
  const data = await getCatalogueData();
  const activeCategory = active ? data.categories.find((category) => category.key === active) : undefined;
  const title = activeCategory ? categoryLabel(activeCategory, locale, dict.categories[activeCategory.key]) : c.title;
  const visibleProducts = active ? data.products.filter((product) => product.category === active) : data.products;
  const chip = "inline-block rounded-ui border px-4 py-2 text-sm transition-colors";

  return (
    <>
      <PageHeader eyebrow={c.eyebrow} title={title} subtitle={c.subtitle} />
      <section className="mx-auto max-w-site px-5 py-12 lg:px-8 lg:py-16">
        {!active && data.categories.length > 0 && (
          <div className="mb-12">
            <h2 className="font-display text-2xl text-charcoal sm:text-3xl">{dict.collections.title}</h2>
            <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {data.categories.map((category) => (
                <li key={category.key}>
                  <Link href={`/${locale}/collections/${category.slug}`} className="group block">
                    <SitePhoto
                      slot={`category-${category.key}`}
                      src={category.imageUrl}
                      alt={categoryLabel(category, locale, dict.categories[category.key])}
                      scene={category.scene}
                      sizes="(min-width:1024px) 260px, 50vw"
                      className="aspect-[4/5] rounded-card transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <h3 className="mt-3 border-b border-stone pb-2 font-display text-lg text-charcoal transition-colors group-hover:border-brand group-hover:text-brand">
                      {categoryLabel(category, locale, dict.categories[category.key])}
                    </h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <nav aria-label={c.filterLabel}>
          <ul className="mb-10 flex flex-wrap gap-2">
            <li><Link href={`/${locale}/collections`} aria-current={!active ? "page" : undefined} className={`${chip} ${!active ? "border-brand bg-brand text-white" : "border-charcoal/25 bg-white hover:border-brand hover:text-brand"}`}>{c.all}</Link></li>
            {data.categories.map((category) => (
              <li key={category.key}>
                <Link href={`/${locale}/collections/${category.slug}`} aria-current={active === category.key ? "page" : undefined} className={`${chip} ${active === category.key ? "border-brand bg-brand text-white" : "border-charcoal/25 bg-white hover:border-brand hover:text-brand"}`}>
                  {categoryLabel(category, locale, dict.categories[category.key])}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {!visibleProducts.length ? (
          <StatePanel title={c.catalogueEmptyTitle} body={c.catalogueEmptyBody} />
        ) : (
          <CatalogueBrowser key={active ?? "all"} products={visibleProducts} categories={data.categories} />
        )}
      </section>
    </>
  );
}
