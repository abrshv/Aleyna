export function SectionHeading({ eyebrow, title, subtitle, className = "" }: { eyebrow: string; title: string; subtitle?: string; className?: string }) {
  return (
    <div className={className}>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-charcoal sm:text-4xl lg:text-[2.75rem]">{title}</h2>
      {subtitle && <p className="mt-4 max-w-xl text-charcoal/75">{subtitle}</p>}
    </div>
  );
}
