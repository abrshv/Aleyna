import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { FurnitureArt } from "@/components/ui/FurnitureArt";
import type { FurnitureDesign } from "@/data/furniture-designs";
import type { FurnitureDesignCopy } from "@/data/furniture-design-copy";

export function DesignCard({ design, locale, copy }: { design: FurnitureDesign; locale: Locale; copy: FurnitureDesignCopy }) {
  return (
    <article className="group min-w-0">
      <Link href={`/${locale}/furniture-designs/${design.slug}`} className="block focus-visible:outline-offset-4">
        <div className="relative aspect-[4/3] overflow-hidden bg-stone">
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.035]">
            <FurnitureArt scene={design.scene} label={`${design.name[locale]} — ${copy.conceptLabel}`} />
          </div>
          <span className="absolute left-4 top-4 bg-ivory/90 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-charcoal">
            {copy.conceptLabel}
          </span>
          <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-brand text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
        <div className="flex items-start justify-between gap-4 border-b border-charcoal/15 py-4">
          <div className="min-w-0">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-walnut">{copy.madeToOrder} · {design.code}</p>
            <h3 className="mt-2 font-display text-xl leading-snug text-charcoal">{design.name[locale]}</h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-charcoal/65">{design.description[locale]}</p>
          </div>
          <span className="sr-only">{copy.viewDesign}</span>
        </div>
      </Link>
    </article>
  );
}
