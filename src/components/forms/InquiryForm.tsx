"use client";

import { useId, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { MessageCircle, Paperclip } from "lucide-react";
import { whatsappHref } from "@/config/business";
import { categories } from "@/data/categories";
import { useI18n } from "@/i18n/provider";
import { phase5Labels } from "@/locales/phase5";
import { buildInquiryMessage, validateInquiry, type InquiryErrors } from "@/lib/inquiry";
import type { Locale } from "@/i18n/config";

type Status = "idle" | "invalid" | "opening" | "unconfigured";
type Values = { name: string; phone: string; message: string; furnitureType: string; dimensions: string };
const MAX_REFERENCE_IMAGE_BYTES = 5 * 1024 * 1024;
const inputCls = "w-full rounded-ui border border-charcoal/25 bg-white px-4 py-3 text-sm placeholder:text-charcoal/45 focus:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-[invalid=true]:border-brand";

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-charcoal">{label}{!optional && <span aria-hidden="true" className="text-brand"> *</span>}</label>
      {children}
      {error && <p id={`${id}-err`} className="mt-1.5 text-sm text-brand-dark">{error}</p>}
    </div>
  );
}

const languageName: Record<Locale, string> = {
  en: "English",
  am: "Amharic",
  ti: "Tigrinya",
};

/**
 * Contact/custom inquiry form. There is intentionally no hidden upload backend:
 * the selected reference image stays on the customer's device and must be attached manually
 * after the WhatsApp chat opens.
 */
export function InquiryForm({ mode }: { mode: "contact" | "custom" }) {
  const { locale, dict, t } = useI18n();
  const f = dict.form;
  const custom = mode === "custom";
  const labels = phase5Labels[locale].form;
  const uid = useId();
  const [values, setValues] = useState<Values>({ name: "", phone: "", message: "", furnitureType: "", dimensions: "" });
  const [preferredLanguage, setPreferredLanguage] = useState<Locale>(locale);
  const [referenceImage, setReferenceImage] = useState<File | null>(null);
  const [referenceImageError, setReferenceImageError] = useState<string>("");
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (key: keyof Values) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((previous) => ({ ...previous, [key]: event.target.value }));
  };
  const id = (key: string) => `${uid}-${key}`;
  const strip = (value: string) => value.replace(/\s*[(（].*[)）]\s*$/, "");

  function onReferenceImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    setReferenceImageError("");
    if (!file) {
      setReferenceImage(null);
      return;
    }
    if (!file.type.startsWith("image/")) {
      setReferenceImage(null);
      setReferenceImageError(labels.referenceImageType);
      event.target.value = "";
      return;
    }
    if (file.size > MAX_REFERENCE_IMAGE_BYTES) {
      setReferenceImage(null);
      setReferenceImageError(labels.referenceImageTooLarge);
      event.target.value = "";
      return;
    }
    setReferenceImage(file);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateInquiry(values, { requireType: custom });
    setErrors(validationErrors);
    const first = (["name", "phone", "furnitureType", "message"] as const).find((key) => validationErrors[key]);
    if (first) {
      setStatus("invalid");
      document.getElementById(id(first))?.focus();
      return;
    }
    if (referenceImageError) {
      setStatus("invalid");
      document.getElementById(id("referenceImage"))?.focus();
      return;
    }

    const typeLabel = values.furnitureType === "other"
      ? f.other
      : values.furnitureType
        ? dict.categories[values.furnitureType as keyof typeof dict.categories]
        : undefined;
    const referenceText = referenceImage
      ? `${referenceImage.name}. ${labels.attachImageInWhatsApp}`
      : undefined;
    const url = whatsappHref(buildInquiryMessage(f.whatsappIntro, [
      [f.name, values.name],
      [f.phone, values.phone],
      [labels.preferredLanguage, languageName[preferredLanguage]],
      [f.furnitureType, custom ? typeLabel : undefined],
      [strip(f.dimensions), custom ? values.dimensions : undefined],
      [custom ? f.details : f.message, values.message],
      [labels.referenceImage, custom ? referenceText : undefined],
    ]));

    if (!url) {
      setStatus("unconfigured");
      return;
    }
    setStatus("opening");
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const error = (key: keyof InquiryErrors) => errors[key] ? t(errors[key]!.key, errors[key]!.vars) : undefined;
  const a11y = (key: keyof InquiryErrors) => ({
    id: id(key),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${id(key)}-err` : undefined,
    "aria-required": true,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Field id={id("name")} label={f.name} error={error("name")}>
        <input type="text" autoComplete="name" value={values.name} onChange={set("name")} className={inputCls} {...a11y("name")} />
      </Field>
      <Field id={id("phone")} label={f.phone} error={error("phone")}>
        <input type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={set("phone")} className={inputCls} {...a11y("phone")} />
      </Field>

      <Field id={id("preferredLanguage")} label={labels.preferredLanguage}>
        <select
          id={id("preferredLanguage")}
          value={preferredLanguage}
          onChange={(event) => setPreferredLanguage(event.target.value as Locale)}
          className={inputCls}
        >
          <option value="en">English</option>
          <option value="am">አማርኛ</option>
          <option value="ti">ትግርኛ</option>
        </select>
      </Field>

      {custom && (
        <>
          <Field id={id("furnitureType")} label={f.furnitureType} error={error("furnitureType")}>
            <select value={values.furnitureType} onChange={set("furnitureType")} className={inputCls} {...a11y("furnitureType")}>
              <option value="">{f.furnitureTypeChoose}</option>
              {categories.map((category) => <option key={category.key} value={category.key}>{dict.categories[category.key]}</option>)}
              <option value="other">{f.other}</option>
            </select>
          </Field>
          <Field id={id("dimensions")} label={f.dimensions} optional>
            <input id={id("dimensions")} type="text" value={values.dimensions} onChange={set("dimensions")} className={inputCls} />
          </Field>
          <Field id={id("referenceImage")} label={labels.referenceImage} optional error={referenceImageError}>
            <div className="rounded-ui border border-dashed border-charcoal/30 bg-ivory p-4">
              <label htmlFor={id("referenceImage")} className="flex cursor-pointer items-center gap-2 text-sm font-medium text-charcoal hover:text-brand">
                <Paperclip className="h-4 w-4" aria-hidden="true" />
                {labels.referenceImage}
              </label>
              <input
                id={id("referenceImage")}
                type="file"
                accept="image/*"
                onChange={onReferenceImageChange}
                className="mt-3 block w-full text-sm file:mr-3 file:rounded-sm file:border-0 file:bg-brand file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-brand-dark"
                aria-invalid={referenceImageError ? true : undefined}
                aria-describedby={referenceImageError ? `${id("referenceImage")}-help ${id("referenceImage")}-err` : `${id("referenceImage")}-help`}
              />
              <p id={`${id("referenceImage")}-help`} className="mt-2 text-xs leading-relaxed text-charcoal/65">{labels.referenceImageHelp}</p>
              {referenceImage && <p className="mt-2 break-all text-xs text-charcoal">{referenceImage.name}</p>}
            </div>
          </Field>
        </>
      )}

      <Field id={id("message")} label={custom ? f.details : f.message} error={error("message")}>
        <textarea rows={5} value={values.message} onChange={set("message")} placeholder={custom ? f.detailsPlaceholder : f.messagePlaceholder} className={inputCls} {...a11y("message")} />
      </Field>

      <button type="submit" className="inline-flex w-full items-center justify-center gap-2.5 rounded-ui bg-brand px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand-dark sm:w-auto">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />{f.send}
      </button>
      <p role={status === "unconfigured" || status === "invalid" ? "alert" : "status"} className={`text-sm ${status === "opening" ? "text-charcoal/70" : "text-brand-dark"}`}>
        {status === "invalid" && (referenceImageError || f.status.fixErrors)}
        {status === "opening" && f.status.opening}
        {status === "unconfigured" && f.status.notConfigured}
      </p>
    </form>
  );
}
