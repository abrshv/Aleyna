/** Shared panel for empty, error and not-found states. */
export function StatePanel({ title, body, children, role }: { title: string; body?: string; children?: React.ReactNode; role?: "alert" | "status" }) {
  return (
    <div role={role} className="mx-auto max-w-xl border border-stone bg-white px-6 py-14 text-center">
      <h2 className="font-display text-2xl text-charcoal sm:text-3xl">{title}</h2>
      {body && <p className="mt-3 text-charcoal/75">{body}</p>}
      {children && <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">{children}</div>}
    </div>
  );
}
