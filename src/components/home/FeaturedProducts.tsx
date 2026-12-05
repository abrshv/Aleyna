import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { sampleProducts } from "@/data/sample-products";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "./ProductCard";

export function FeaturedProducts({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { featured: f } = dict;
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-site px-5 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow={f.eyebrow} title={f.title} />
          <Link href={`/${locale}/collections`} className="inline-flex items-center gap-2 border-b border-charcoal pb-1 text-xs font-semibold uppercase tracking-[0.14em] hover:border-brand hover:text-brand">
            {f.viewAll}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
        <ul className="mt-12 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {sampleProducts.map((p, i) => (
            <li key={p.id}><Reveal delay={i * 70} className="h-full"><ProductCard product={p} locale={locale} dict={dict} sample /></Reveal></li>
          ))}
        </ul>
        <p className="mt-8 border-l-2 border-walnut pl-4 text-sm text-charcoal/70">{f.sampleNotice}</p>
      </div>
    </section>
  );
}
