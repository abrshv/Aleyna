import Link from "next/link";
import type { CategoryKey } from "@/data/categories";
import { getCatalogueData } from "@/data/catalogue";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/locales/en";
import { categoryLabel } from "@/lib/sheets/normalize";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatePanel } from "@/components/ui/StatePanel";
import { CatalogueBrowser } from "./CatalogueBrowser";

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

  const categoryLinks = (
    <ul className="grid grid-cols-2 gap-1 p-2 lg:grid-cols-1 lg:p-0">
      <li>
        <Link
          href={`/${locale}/collections`}
          aria-current={!active ? "page" : undefined}
          className={`block rounded-sm px-3 py-2.5 text-sm transition-colors ${
            !active
              ? "bg-brand/5 font-semibold text-brand"
              : "text-charcoal/75 hover:bg-stone/50 hover:text-brand"
          }`}
        >
          {c.all}
        </Link>
      </li>
      {data.categories.map((category) => {
        const selected = active === category.key;
        return (
          <li key={category.key}>
            <Link
              href={`/${locale}/collections/${category.slug}`}
              aria-current={selected ? "page" : undefined}
              className={`block rounded-sm px-3 py-2.5 text-sm transition-colors ${
                selected
                  ? "bg-brand/5 font-semibold text-brand"
                  : "text-charcoal/75 hover:bg-stone/50 hover:text-brand"
              }`}
            >
              {categoryLabel(category, locale, dict.categories[category.key])}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      <PageHeader eyebrow={c.eyebrow} title={title} subtitle={c.subtitle} />

      <section className="mx-auto max-w-site px-4 py-6 sm:px-5 sm:py-8 lg:px-6 lg:py-9">
        <details className="mb-5 rounded-sm border border-stone bg-white lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-charcoal [&::-webkit-details-marker]:hidden">
            {c.filterLabel}
            <span aria-hidden="true" className="text-lg font-normal text-walnut">+</span>
          </summary>
          <nav aria-label={c.filterLabel} className="border-t border-stone">
            {categoryLinks}
          </nav>
        </details>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-8">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <h2 className="mb-3 border-b border-stone pb-3 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
                {c.filterLabel}
              </h2>
              <nav aria-label={c.filterLabel}>{categoryLinks}</nav>
            </div>
          </aside>

          <div className="min-w-0">
            {!visibleProducts.length ? (
              <StatePanel title={c.catalogueEmptyTitle} body={c.catalogueEmptyBody} />
            ) : (
              <CatalogueBrowser
                key={active ?? "all"}
                products={visibleProducts}
                categories={data.categories}
              />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
