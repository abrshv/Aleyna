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
              sizes="(max-width: 639px) 50vw, (max-width: 1023px) 50vw, 33vw"
              className="image-motion-media object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-charcoal/45">
              <ImageIcon className="h-8 w-8" aria-hidden="true" />
              <span className="text-xs">{copy.conceptLabel}</span>
            </div>
          )}
          <span className="absolute left-2 top-2 bg-ivory/90 px-2 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.1em] text-charcoal sm:left-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-[0.65rem]">
            {copy.conceptLabel}
          </span>
          <span className="absolute bottom-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-brand text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:bottom-4 sm:right-4 sm:h-10 sm:w-10">
            <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </span>
        </div>
        <div className="flex items-start justify-between gap-2 border-b border-charcoal/15 py-3 sm:gap-4 sm:py-4">
          <div className="min-w-0">
            <p className="text-[0.55rem] font-semibold uppercase tracking-[0.1em] text-walnut sm:text-[0.65rem] sm:tracking-[0.16em]">{copy.madeToOrder} · {design.code}</p>
            <h3 className="mt-1.5 font-sans text-[0.8rem] font-medium leading-[1.55] text-charcoal sm:mt-2 sm:text-[0.9rem] sm:leading-[1.6]">{design.name[locale]}</h3>
          </div>
          <span className="sr-only">{copy.viewDesign}</span>
        </div>
      </Link>
    </article>
  );
}
