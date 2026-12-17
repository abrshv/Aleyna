import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ImageIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { FurnitureDesign } from "@/lib/sheets/made-to-order";
import type { FurnitureDesignCopy } from "@/data/furniture-design-copy";

export function DesignCard({
  design,
  locale,
  copy,
}: {
  design: FurnitureDesign;
  locale: Locale;
  copy: FurnitureDesignCopy;
}) {
  const image = design.imageUrl ?? design.gallery[0];

  return (
    <article className="group min-w-0">
      <Link href={`/${locale}/furniture-designs/${design.slug}`} className="block focus-visible:outline-offset-4">
        <div data-image-motion="true" className="image-motion-frame relative aspect-[4/3] overflow-hidden bg-stone">
          {image ? (
            <Image
              src={image}
              alt={design.name[locale]}
              fill
              unoptimized
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
              className="image-motion-media object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-charcoal/45">
              <ImageIcon className="h-8 w-8" aria-hidden="true" />
              <span className="text-xs">{copy.conceptLabel}</span>
            </div>
          )}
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
