"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { StatePanel } from "@/components/ui/StatePanel";
import { useI18n } from "@/i18n/provider";

export default function LocaleNotFound() {
  const { locale, dict } = useI18n();
  return (
    <div className="px-5 py-24">
      <StatePanel title={dict.notFound.title} body={dict.notFound.body}>
        <ButtonLink href={`/${locale}`}>{dict.notFound.cta}</ButtonLink>
      </StatePanel>
    </div>
  );
}
