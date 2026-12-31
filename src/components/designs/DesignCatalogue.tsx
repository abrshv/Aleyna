"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { CategoryKey } from "@/data/categories";
import type { Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import type { CatalogueCategory } from "@/lib/sheets/types";
import type { FurnitureDesign } from "@/lib/sheets/made-to-order";
import { categoryLabel } from "@/lib/sheets/normalize";
import { furnitureDesignCopy } from "@/data/furniture-design-copy";
import { phase5Labels } from "@/locales/phase5";
import { DesignCard } from "./DesignCard";

type ActiveFilter = "all" | CategoryKey;
type DesignSort = "recommended" | "name-asc" | "name-desc";

const normalize = (value: string) => value.normalize("NFKC").toLocaleLowerCase().trim();

export function DesignCatalogue({
  locale,
  designs,
  categories,
}: {
  locale: Locale;
  designs: FurnitureDesign[];
  categories: CatalogueCategory[];
}) {
  const copy = furnitureDesignCopy[locale];
  const { dict } = useI18n();
  const sortLabels = phase5Labels[locale].catalogue;
  const [active, setActive] = useState<ActiveFilter>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<DesignSort>("recommended");

  // Show every active category returned from the categories table.
  // A category remains available in the filter even when no design is assigned to it yet.
  const availableCategories = useMemo(
    () => categories,
    [categories],
  );

  const filtered = useMemo(() => {
    const needle = normalize(query);
    const matching = designs.filter((design) => {
      const matchesCategory = active === "all" || design.categoryFilter === active;
      const matchesSearch = !needle || [
        design.name[locale],
        design.name.en,
        design.code,
      ].some((value) => value && normalize(value).includes(needle));
      return matchesCategory && matchesSearch;
    });

    if (sort === "name-asc") {
      return [...matching].sort((a, b) => a.name[locale].localeCompare(b.name[locale], locale));
    }
    if (sort === "name-desc") {
      return [...matching].sort((a, b) => b.name[locale].localeCompare(a.name[locale], locale));
    }
    return matching;
  }, [active, designs, locale, query, sort]);

  const categoryList = (
    <ul className="space-y-0.5">
      <li>
        <button
          type="button"
          onClick={(event) => {
            setActive("all");
            event.currentTarget.closest("details")?.removeAttribute("open");
          }}
          aria-pressed={active === "all"}
          className={`w-full rounded-sm px-3 py-2.5 text-left text-sm transition-colors ${
            active === "all"
              ? "bg-brand/5 font-semibold text-brand"
              : "text-charcoal/75 hover:bg-stone/50 hover:text-brand"
          }`}
        >
          {copy.filters.all}
        </button>
      </li>
      {availableCategories.map((category) => {
        const selected = active === category.key;
        return (
          <li key={category.key}>
            <button
              type="button"
              onClick={(event) => {
                setActive(category.key);
                event.currentTarget.closest("details")?.removeAttribute("open");
              }}
              aria-pressed={selected}
              className={`w-full rounded-sm px-3 py-2.5 text-left text-sm transition-colors ${
                selected
                  ? "bg-brand/5 font-semibold text-brand"
                  : "text-charcoal/75 hover:bg-stone/50 hover:text-brand"
              }`}
            >
              {categoryLabel(category, locale, dict.categories[category.key])}
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-8">
      <aside className="hidden lg:block">
        <div className="sticky top-24">
          <h2 className="mb-3 border-b border-stone pb-3 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
            {dict.catalogue.filterLabel}
          </h2>
          {categoryList}
        </div>
      </aside>

      <div className="min-w-0">
        <div className="mb-4 border-l-2 border-brand bg-white px-3 py-2.5 sm:mb-5 sm:px-4">
          <h2 className="text-xs font-semibold text-charcoal">{copy.noticeTitle}</h2>
          <p className="mt-1 text-xs leading-relaxed text-charcoal/65">{copy.noticeText}</p>
        </div>

        <div className="flex min-w-0 items-center gap-2">
          <div className="relative min-w-0 flex-1">
            <label htmlFor="design-search" className="sr-only">{dict.catalogue.searchLabel}</label>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/45" aria-hidden="true" />
            <input
              id="design-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={dict.catalogue.searchPlaceholder}
              className="h-10 w-full min-w-0 rounded-ui border border-charcoal/20 bg-white py-2 pl-9 pr-8 text-xs placeholder:text-charcoal/45 focus:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={dict.catalogue.clearFilters}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-ui p-1.5 text-charcoal/55 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <details className="group relative shrink-0 lg:hidden">
            <summary
              aria-label={dict.catalogue.filterLabel}
              title={dict.catalogue.filterLabel}
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-ui border border-charcoal/20 bg-white text-charcoal transition-colors hover:border-brand hover:text-brand [&::-webkit-details-marker]:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">{dict.catalogue.filterLabel}</span>
            </summary>
            <nav
              aria-label={dict.catalogue.filterLabel}
              className="absolute right-0 top-full z-30 mt-2 max-h-[min(65vh,24rem)] w-60 overflow-y-auto rounded-ui border border-stone bg-white p-2 shadow-xl"
            >
              {categoryList}
            </nav>
          </details>

          <div className="shrink-0">
            <label htmlFor="design-sort" className="sr-only">{sortLabels.sortLabel}</label>
            <select
              id="design-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as DesignSort)}
              className="h-10 w-[7.25rem] rounded-ui border border-charcoal/20 bg-white px-2 text-xs text-charcoal focus:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto sm:min-w-44 sm:px-3.5 sm:text-sm"
            >
              <option value="recommended">{sortLabels.sortRecommended}</option>
              <option value="name-asc">{sortLabels.sortNameAsc}</option>
              <option value="name-desc">{sortLabels.sortNameDesc}</option>
            </select>
          </div>
        </div>

        <p className="mt-3 text-xs text-charcoal/60 sm:mt-4 sm:text-sm" role="status" aria-live="polite">
          {filtered.length === 1 ? copy.resultOne : copy.resultCount.replace("{count}", String(filtered.length))}
        </p>

        {filtered.length > 0 ? (
          <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-6 sm:mt-6 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
            {filtered.map((design) => (
              <DesignCard key={design.slug} design={design} locale={locale} copy={copy} />
            ))}
          </div>
        ) : (
          <div className="mt-6 border border-charcoal/15 bg-white px-5 py-8 text-center">
            <h2 className="font-display text-lg text-charcoal">{copy.emptyTitle}</h2>
            <p className="mt-2 text-sm text-charcoal/65">
              {designs.length === 0 ? copy.emptyCatalogue : copy.emptySearch}
            </p>
            {(query || active !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActive("all");
                }}
                className="mt-4 text-xs font-semibold text-brand underline-offset-4 hover:underline"
              >
                {dict.catalogue.clearFilters}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
