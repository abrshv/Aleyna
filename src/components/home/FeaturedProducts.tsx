import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getCatalogueData } from "@/data/catalogue";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/locales/en";
import { categoryLabel } from "@/lib/sheets/normalize";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "./ProductCard";
export async function FeaturedProducts({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { featured: f } = dict;
  const { products, categories } = await getCatalogueData();
  const featuredProducts = products.filter((product) => product.featured);
  if (!featuredProducts.length) return null;
  return (
    <section className="bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-site px-5 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow={f.eyebrow} title={f.title} />
          <Link href={`/${locale}/collections`} className="inline-flex items-center gap-2 border-b border-charcoal pb-1 text-xs font-semibold uppercase tracking-[0.14em] hover:border-brand hover:text-brand">
            {f.viewAll}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
        <ul className="mt-12 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, index) => {
            const category = categories.find((item) => item.key === product.category);
            return (
              <li key={product.id}>
                <Reveal delay={index * 70} className="h-full">
                  <ProductCard product={product} locale={locale} dict={dict} categoryName={category ? categoryLabel(category, locale, dict.categories[product.category]) : undefined} imageAspect="landscape" />
                </Reveal>
              </li>
            );
          })}
        </ul>
        {featuredProducts.some((product) => product.sample) && <p className="mt-8 border-l-2 border-walnut pl-4 text-sm text-charcoal/70">{f.sampleNotice}</p>}
      </div>
    </section>
  );
}
