"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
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

/** Client-side search and sorting over the already category-filtered Google Sheets products. */
export function CatalogueBrowser({ products, categories }: { products: Product[]; categories: CatalogueCategory[] }) {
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
    <div>
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <div className="relative max-w-md">
          <label htmlFor="catalogue-search" className="sr-only">{c.searchLabel}</label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/50" aria-hidden="true" />
          <input
            id="catalogue-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={c.searchPlaceholder}
            className="w-full rounded-ui border border-charcoal/25 bg-white py-3 pl-10 pr-10 text-sm placeholder:text-charcoal/50 focus:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label={c.clearFilters} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-ui p-1.5 text-charcoal/60 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="sm:min-w-56">
          <label htmlFor="catalogue-sort" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/70">{labels.sortLabel}</label>
          <select
            id="catalogue-sort"
            value={sort}
            onChange={(event) => setSort(event.target.value as CatalogueSort)}
            className="w-full rounded-ui border border-charcoal/25 bg-white px-3.5 py-3 text-sm focus:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <option value="recommended">{labels.sortRecommended}</option>
            <option value="featured">{labels.sortFeatured}</option>
            <option value="name-asc">{labels.sortNameAsc}</option>
            <option value="name-desc">{labels.sortNameDesc}</option>
            <option value="custom-order">{labels.sortCustomOrder}</option>
          </select>
        </div>
      </div>

      <p className="mt-4 text-sm text-charcoal/70" role="status" aria-live="polite">
        {results.length === 1 ? c.resultOne : t("catalogue.resultCount", { count: results.length })}
      </p>
      {results.length ? (
        <ul className="mt-6 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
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
