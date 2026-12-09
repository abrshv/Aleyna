"use client";

import { useI18n } from "@/i18n/provider";

export default function CollectionsLoading() {
  const { dict } = useI18n();
  return (
    <div role="status" aria-live="polite" className="mx-auto max-w-site px-5 py-16 lg:px-8">
      <p className="sr-only">{dict.loadingState.catalogue}</p>
      <div aria-hidden="true" className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="bg-white ring-1 ring-stone">
            <div className="aspect-[4/5] animate-pulse bg-stone motion-reduce:animate-none" />
            <div className="space-y-3 p-5"><div className="h-3 w-1/3 bg-stone" /><div className="h-5 w-2/3 bg-stone" /></div>
          </div>
        ))}
      </div>
    </div>
  );
}
