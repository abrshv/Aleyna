"use client";

import { useMemo, useState } from "react";
import type { CategoryKey } from "@/data/categories";
import type { Locale } from "@/i18n/config";
import type { CatalogueCategory } from "@/lib/sheets/types";
import type { FurnitureDesign } from "@/lib/sheets/made-to-order";
import { furnitureDesignCopy } from "@/data/furniture-design-copy";
import { DesignCard } from "./DesignCard";

type ActiveFilter = "all" | CategoryKey;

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
  const [active, setActive] = useState<ActiveFilter>("all");
  const filtered = useMemo(
    () => active === "all" ? designs : designs.filter((design) => design.categoryFilter === active),
    [active, designs],
  );

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" aria-label={copy.viewAll}>
        <button
          type="button"
          onClick={() => setActive("all")}
          aria-pressed={active === "all"}
          className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${active === "all" ? "border-brand bg-brand text-white" : "border-charcoal/20 bg-transparent text-charcoal hover:border-brand hover:text-brand"}`}
        >
          {copy.filters.all}
        </button>
        {categories.map((category) => {
          const label = category[`name_${locale}`]?.trim() || category.name_en?.trim() || category.key;
          const selected = active === category.key;
          return (
            <button
              key={category.key}
              type="button"
              onClick={() => setActive(category.key)}
              aria-pressed={selected}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${selected ? "border-brand bg-brand text-white" : "border-charcoal/20 bg-transparent text-charcoal hover:border-brand hover:text-brand"}`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
          {filtered.map((design) => (
            <DesignCard key={design.slug} design={design} locale={locale} copy={copy} />
          ))}
        </div>
      ) : (
        <p className="border border-charcoal/15 bg-white p-8 text-sm text-charcoal/70">
          {designs.length === 0
            ? "No made-to-order designs are available yet. Please check back soon."
            : "No designs are available in this category yet."}
        </p>
      )}
    </div>
  );
}
