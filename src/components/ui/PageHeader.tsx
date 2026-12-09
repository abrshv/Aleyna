export function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="border-b border-stone bg-white">
      <div className="mx-auto max-w-site px-5 py-12 lg:px-8 lg:py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">{eyebrow}</p>
        <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-charcoal sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-charcoal/75">{subtitle}</p>}
      </div>
    </div>
  );
}
