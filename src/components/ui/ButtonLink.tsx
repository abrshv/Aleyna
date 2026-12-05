import Link from "next/link";

const base = "inline-flex items-center justify-center gap-2.5 rounded-ui px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-300";
const variants = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  outline: "border border-charcoal/70 text-charcoal hover:bg-charcoal hover:text-white",
  light: "bg-white text-brand-dark hover:bg-ivory",
  ghostLight: "border border-white/70 text-white hover:bg-white hover:text-brand-dark",
} as const;

type Props = { href: string; variant?: keyof typeof variants; external?: boolean; children: React.ReactNode; className?: string };

export function ButtonLink({ href, variant = "primary", external, children, className = "" }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}</a>
  ) : (
    <Link href={href} className={cls}>{children}</Link>
  );
}
