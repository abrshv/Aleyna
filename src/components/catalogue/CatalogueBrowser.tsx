"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { localizeProduct, type Product } from "@/data/products";
import { useI18n } from "@/i18n/provider";
import { ProductCard } from "@/components/home/ProductCard";
import { StatePanel } from "@/components/ui/StatePanel";

const norm = (s: string) => s.normalize("NFKC").toLowerCase().trim();

/** Client-side name search over the (already category-filtered) product list. Matches every language. */
export function CatalogueBrowser({ products }: { products: Product[] }) {
  const { locale, dict, t } = useI18n();
  const c = dict.catalogue;
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const needle = norm(q);
    if (!needle) return products;
    return products.filter((p) => [p.name_en, p.name_am, p.name_ti, localizeProduct(p, locale).name.text].some((n) => n && norm(n).includes(needle)));
  }, [products, q, locale]);

  if (!products.length) return <StatePanel title={c.catalogueEmptyTitle} body={c.catalogueEmptyBody} />;

  return (
    <div>
      <div className="relative max-w-md">
        <label htmlFor="catalogue-search" className="sr-only">{c.searchLabel}</label>
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/50" aria-hidden="true" />
        <input id="catalogue-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.searchPlaceholder}
          className="w-full rounded-ui border border-charcoal/25 bg-white py-3 pl-10 pr-10 text-sm placeholder:text-charcoal/50 focus:border-brand focus:outline-none" />
        {q && (
          <button type="button" onClick={() => setQ("")} aria-label={c.clearFilters} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-ui p-1.5 text-charcoal/60 hover:text-brand">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
      <p className="mt-4 text-sm text-charcoal/70" role="status" aria-live="polite">
        {results.length === 1 ? c.resultOne : t("catalogue.resultCount", { count: results.length })}
      </p>
      {results.length ? (
        <ul className="mt-6 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {results.map((p) => <li key={p.id}><ProductCard product={p} locale={locale} dict={dict} /></li>)}
        </ul>
      ) : (
        <div className="mt-8">
          <StatePanel title={c.emptyTitle} body={c.emptyBody}>
            <button type="button" onClick={() => setQ("")} className="inline-flex rounded-ui border border-charcoal/70 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-charcoal hover:text-white">{c.clearFilters}</button>
          </StatePanel>
        </div>
      )}
    </div>
  );
}
