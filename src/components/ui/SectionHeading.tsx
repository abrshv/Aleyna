export function SectionHeading({ eyebrow, title, subtitle, className = "" }: { eyebrow: string; title: string; subtitle?: string; className?: string }) {
  return (
    <div className={className}>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">{eyebrow}</p>
      <h2 className="mt-3 font-display text-[1.35rem] font-semibold leading-[1.55] tracking-normal text-charcoal sm:text-2xl sm:leading-[1.5] lg:text-[1.75rem]">{title}</h2>
      {subtitle && <p className="mt-4 max-w-xl text-charcoal/75">{subtitle}</p>}
    </div>
  );
}
