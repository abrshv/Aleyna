export function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="border-b border-stone bg-ivory">
      <div className="mx-auto max-w-site px-4 py-7 sm:px-5 sm:py-8 lg:px-6 lg:py-9">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-brand sm:text-xs">{eyebrow}</p>
        <h1 className="mt-2 font-display text-2xl font-medium leading-tight text-charcoal sm:mt-3 sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/75 sm:mt-4 sm:text-base">{subtitle}</p>}
      </div>
    </div>
  );
}
