"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { FurnitureDesign } from "@/lib/sheets/made-to-order";
import { furnitureDesignCopy, type DesignFilter } from "@/data/furniture-design-copy";
import { DesignCard } from "./DesignCard";

const filterOrder: DesignFilter[] = ["all", "living", "sofas", "bedroom", "dining", "storage"];

export function DesignCatalogue({
  locale,
  designs,
}: {
  locale: Locale;
  designs: FurnitureDesign[];
}) {
  const copy = furnitureDesignCopy[locale];
  const [active, setActive] = useState<DesignFilter>("all");
  const filtered = useMemo(
    () => active === "all" ? designs : designs.filter((design) => design.categoryFilter === active),
    [active, designs],
  );

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" aria-label={copy.viewAll}>
        {filterOrder.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            aria-pressed={active === filter}
            className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${active === filter ? "border-brand bg-brand text-white" : "border-charcoal/20 bg-transparent text-charcoal hover:border-brand hover:text-brand"}`}
          >
            {copy.filters[filter]}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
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
