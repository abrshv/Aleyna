import Link from "next/link";
import { getCatalogueData } from "@/data/catalogue";
import type { CategoryKey } from "@/data/categories";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/locales/en";
import { categoryLabel } from "@/lib/sheets/normalize";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatePanel } from "@/components/ui/StatePanel";
import { CatalogueBrowser } from "./CatalogueBrowser";
import { SitePhoto } from "@/components/ui/SitePhoto";

/**
 * Collections page.
 * The large category image cards have been removed from this page.
 * Product filtering by category remains available through the filter chips.
 * Products continue to come from the existing cached Google Sheets request.
 */
export async function CatalogueView({
  locale,
  dict,
  active,
}: {
  locale: Locale;
  dict: Dictionary;
  active?: CategoryKey;
}) {
  const c = dict.catalogue;
  const data = await getCatalogueData();
  const activeCategory = active
    ? data.categories.find((category) => category.key === active)
    : undefined;
  const title = activeCategory
    ? categoryLabel(activeCategory, locale, dict.categories[activeCategory.key])
    : c.title;
  const visibleProducts = active
    ? data.products.filter((product) => product.category === active)
    : data.products;
  const chip = "inline-block rounded-ui border px-4 py-2 text-sm transition-colors";

  return (
    <>
      <PageHeader eyebrow={c.eyebrow} title={title} subtitle={c.subtitle} />

      {!active && (
        <section className="mx-auto max-w-site px-5 pb-8 pt-8 lg:px-8 lg:pb-10 lg:pt-10">
          <h2 className="font-display text-2xl font-medium text-charcoal sm:text-3xl">
            {dict.collections.title}
          </h2>
          <ul className={`mt-5 grid gap-x-5 gap-y-7 sm:gap-x-6 ${data.categories.length === 1 ? "grid-cols-1" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"}`}>
            {data.categories.map((item) => (
              <li key={item.key} className={data.categories.length === 1 ? "w-full max-w-md" : undefined}>
                <Link href={`/${locale}/collections/${item.slug}`} className="group block">
                  <div className="overflow-hidden rounded-card">
                    <SitePhoto
                      slot={`category-${item.key}`}
                      src={item.imageUrl}
                      alt={categoryLabel(item, locale, dict.categories[item.key])}
                      scene={item.scene}
                      sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw"
                      className="aspect-[4/5] transition-transform duration-700 group-hover:scale-[1.035]"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2 border-b border-stone pb-3 transition-colors group-hover:border-brand">
                    <h3 className="font-display text-lg text-charcoal sm:text-xl">
                      {categoryLabel(item, locale, dict.categories[item.key])}
                    </h3>
                    <span className="text-sm text-walnut transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mx-auto max-w-site px-5 py-8 lg:px-8 lg:py-12">
        {/* Category image cards intentionally removed. Keep these filters so
            visitors can still browse products by furniture category. */}
        <nav aria-label={c.filterLabel}>
          <ul className="mb-10 flex flex-wrap gap-2">
            <li>
              <Link
                href={`/${locale}/collections`}
                aria-current={!active ? "page" : undefined}
                className={`${chip} ${!active ? "border-brand bg-brand text-white" : "border-charcoal/25 bg-white hover:border-brand hover:text-brand"}`}
              >
                {c.all}
              </Link>
            </li>
            {data.categories.map((category) => (
              <li key={category.key}>
                <Link
                  href={`/${locale}/collections/${category.slug}`}
                  aria-current={active === category.key ? "page" : undefined}
                  className={`${chip} ${active === category.key ? "border-brand bg-brand text-white" : "border-charcoal/25 bg-white hover:border-brand hover:text-brand"}`}
                >
                  {categoryLabel(category, locale, dict.categories[category.key])}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {!visibleProducts.length ? (
          <StatePanel title={c.catalogueEmptyTitle} body={c.catalogueEmptyBody} />
        ) : (
          <CatalogueBrowser
            key={active ?? "all"}
            products={visibleProducts}
            categories={data.categories}
          />
        )}
      </section>
    </>
  );
}
