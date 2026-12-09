import Link from "next/link";
import { categories, type CategoryKey } from "@/data/categories";
import { getProducts, type Product } from "@/data/products";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/locales/en";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatePanel } from "@/components/ui/StatePanel";
import { CatalogueBrowser } from "./CatalogueBrowser";

/** Catalogue page body: category chips (real links) + searchable grid. `active` filters by category. */
export async function CatalogueView({ locale, dict, active }: { locale: Locale; dict: Dictionary; active?: CategoryKey }) {
  const c = dict.catalogue;
  let products: Product[] | null = null;
  try { products = await getProducts(); } catch { products = null; }

  const chip = "inline-block rounded-ui border px-4 py-2 text-sm transition-colors";
  return (
    <>
      <PageHeader eyebrow={c.eyebrow} title={active ? dict.categories[active] : c.title} subtitle={c.subtitle} />
      <section className="mx-auto max-w-site px-5 py-12 lg:px-8 lg:py-16">
        <nav aria-label={c.filterLabel}>
          <ul className="mb-10 flex flex-wrap gap-2">
            <li><Link href={`/${locale}/collections`} aria-current={!active ? "page" : undefined} className={`${chip} ${!active ? "border-brand bg-brand text-white" : "border-charcoal/25 bg-white hover:border-brand hover:text-brand"}`}>{c.all}</Link></li>
            {categories.map((cat) => (
              <li key={cat.key}>
                <Link href={`/${locale}/collections/${cat.slug}`} aria-current={active === cat.key ? "page" : undefined} className={`${chip} ${active === cat.key ? "border-brand bg-brand text-white" : "border-charcoal/25 bg-white hover:border-brand hover:text-brand"}`}>{dict.categories[cat.key]}</Link>
              </li>
            ))}
          </ul>
        </nav>
        {products === null ? (
          <StatePanel role="alert" title={c.errorTitle} body={c.errorBody} />
        ) : (
          <CatalogueBrowser key={active ?? "all"} products={active ? products.filter((p) => p.category === active) : products} />
        )}
      </section>
    </>
  );
}
