"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { CategoryKey } from "@/data/categories";
import type { Product } from "@/data/product-types";
import { localizeProduct } from "@/data/product-utils";
import type { CatalogueCategory } from "@/lib/sheets/types";
import { categoryLabel } from "@/lib/sheets/normalize";
import { sortCatalogueProducts, type CatalogueSort } from "@/lib/catalogue-sort";
import { phase5Labels } from "@/locales/phase5";
import { useI18n } from "@/i18n/provider";
import { ProductCard } from "@/components/home/ProductCard";
import { StatePanel } from "@/components/ui/StatePanel";

const norm = (value: string) => value.normalize("NFKC").toLowerCase().trim();

/** Compact filtering, search and sorting controls for the product catalogue. */
export function CatalogueBrowser({
  products,
  categories,
  active,
}: {
  products: Product[];
  categories: CatalogueCategory[];
  active?: CategoryKey;
}) {
  const { locale, dict, t } = useI18n();
  const c = dict.catalogue;
  const labels = phase5Labels[locale].catalogue;
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<CatalogueSort>("recommended");

  const results = useMemo(() => {
    const needle = norm(query);
    const filtered = !needle
      ? products
      : products.filter((product) => [
          product.name_en,
          product.name_am,
          product.name_ti,
          localizeProduct(product, locale).name.text,
        ].some((name) => name && norm(name).includes(needle)));
    return sortCatalogueProducts(filtered, sort, locale);
  }, [products, query, locale, sort]);

  if (!products.length) return <StatePanel title={c.catalogueEmptyTitle} body={c.catalogueEmptyBody} />;

  return (
    <div className="min-w-0">
      <div className="flex min-w-0 items-center gap-2">
        <div className="relative min-w-0 flex-1">
          <label htmlFor="catalogue-search" className="sr-only">{c.searchLabel}</label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/45" aria-hidden="true" />
          <input
            id="catalogue-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={c.searchPlaceholder}
            className="h-10 w-full min-w-0 rounded-ui border border-charcoal/20 bg-white py-2 pl-9 pr-8 text-xs placeholder:text-charcoal/45 focus:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:text-sm"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={c.clearFilters}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-ui p-1.5 text-charcoal/55 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <details className="group relative shrink-0 lg:hidden">
          <summary
            aria-label={c.filterLabel}
            title={c.filterLabel}
            className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-ui border border-charcoal/20 bg-white text-charcoal transition-colors hover:border-brand hover:text-brand [&::-webkit-details-marker]:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">{c.filterLabel}</span>
          </summary>
          <nav
            aria-label={c.filterLabel}
            className="absolute right-0 top-full z-30 mt-2 max-h-[min(65vh,24rem)] w-60 overflow-y-auto rounded-ui border border-stone bg-white p-2 shadow-xl"
          >
            <ul className="space-y-0.5">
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
              {categories.map((category) => {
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
          </nav>
        </details>

        <div className="shrink-0">
          <label htmlFor="catalogue-sort" className="sr-only">{labels.sortLabel}</label>
          <select
            id="catalogue-sort"
            value={sort}
            onChange={(event) => setSort(event.target.value as CatalogueSort)}
            className="h-10 w-[7.25rem] rounded-ui border border-charcoal/20 bg-white px-2 text-xs text-charcoal focus:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto sm:min-w-56 sm:px-3.5 sm:text-sm"
          >
            <option value="recommended">{labels.sortRecommended}</option>
            <option value="featured">{labels.sortFeatured}</option>
            <option value="name-asc">{labels.sortNameAsc}</option>
            <option value="name-desc">{labels.sortNameDesc}</option>
            <option value="custom-order">{labels.sortCustomOrder}</option>
          </select>
        </div>
      </div>

      <p className="mt-3 text-xs text-charcoal/60 sm:mt-4 sm:text-sm" role="status" aria-live="polite">
        {results.length === 1 ? c.resultOne : t("catalogue.resultCount", { count: results.length })}
      </p>
      {results.length ? (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-6 lg:grid-cols-4">
          {results.map((product) => {
            const category = categories.find((item) => item.key === product.category);
            return <li key={product.id}><ProductCard product={product} locale={locale} dict={dict} categoryName={category ? categoryLabel(category, locale, dict.categories[product.category]) : undefined} imageAspect="landscape" /></li>;
          })}
        </ul>
      ) : (
        <div className="mt-8">
          <StatePanel title={c.emptyTitle} body={c.emptyBody}>
            <button type="button" onClick={() => setQuery("")} className="inline-flex rounded-ui border border-charcoal/70 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-charcoal hover:text-white">{c.clearFilters}</button>
          </StatePanel>
        </div>
      )}
    </div>
  );
}
