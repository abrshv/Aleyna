"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { StatePanel } from "@/components/ui/StatePanel";
import { useI18n } from "@/i18n/provider";

export default function LocaleError({ reset }: { error: Error; reset: () => void }) {
  const { locale, dict } = useI18n();
  return (
    <div className="px-5 py-24">
      <StatePanel role="alert" title={dict.errorPage.title} body={dict.errorPage.body}>
        <button type="button" onClick={reset} className="inline-flex rounded-ui bg-brand px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-brand-dark">{dict.errorPage.retry}</button>
        <ButtonLink href={`/${locale}`} variant="outline">{dict.common.backHome}</ButtonLink>
      </StatePanel>
    </div>
  );
}
