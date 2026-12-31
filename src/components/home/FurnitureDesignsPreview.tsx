import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getMadeToOrderDesigns } from "@/lib/sheets/made-to-order";
import { furnitureDesignCopy } from "@/data/furniture-design-copy";
import { DesignCard } from "@/components/designs/DesignCard";

/** Show the first three valid active/orderable designs, ordered by sort_order. */
export async function FurnitureDesignsPreview({ locale }: { locale: Locale }) {
  const copy = furnitureDesignCopy[locale];
  const designs = (await getMadeToOrderDesigns()).slice(0, 3);

  // Do not show hardcoded samples or an empty MADE TO ORDER section.
  if (designs.length === 0) return null;

  return (
    <section className="bg-ivory py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-site px-5 lg:px-8">
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-brand">{copy.eyebrow}</p>
            <h2 className="mt-3 font-display text-[1.35rem] font-semibold leading-[1.55] text-charcoal sm:text-2xl sm:leading-[1.5] lg:text-[1.75rem]">{copy.title}</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal/65">{copy.description}</p>
          </div>
          <Link href={`/${locale}/furniture-designs`} className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand underline-offset-4 hover:underline">
            {copy.viewAll} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-6 sm:gap-y-9 lg:grid-cols-3">
          {designs.map((design) => (
            <DesignCard key={design.slug} design={design} locale={locale} copy={copy} />
          ))}
        </div>
      </div>
    </section>
  );
}
