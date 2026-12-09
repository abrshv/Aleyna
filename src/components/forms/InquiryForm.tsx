"use client";

import { useId, useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/config/business";
import { categories } from "@/data/categories";
import { useI18n } from "@/i18n/provider";
import { buildInquiryMessage, validateInquiry, type InquiryErrors } from "@/lib/inquiry";

type Status = "idle" | "invalid" | "opening" | "unconfigured";
const inputCls = "w-full rounded-ui border border-charcoal/25 bg-white px-4 py-3 text-sm placeholder:text-charcoal/45 focus:border-brand focus:outline-none aria-[invalid=true]:border-brand";

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-charcoal">{label}{!optional && <span aria-hidden="true" className="text-brand"> *</span>}</label>
      {children}
      {error && <p id={`${id}-err`} className="mt-1.5 text-sm text-brand-dark">{error}</p>}
    </div>
  );
}

/**
 * Contact / custom-furniture inquiry form. There is no backend: valid input is turned into a
 * WhatsApp message (wa.me link) once a WhatsApp number is set in src/config/business.ts.
 */
export function InquiryForm({ mode }: { mode: "contact" | "custom" }) {
  const { dict, t } = useI18n();
  const f = dict.form;
  const custom = mode === "custom";
  const uid = useId();
  const [v, setV] = useState({ name: "", phone: "", message: "", furnitureType: "", dimensions: "" });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setV((p) => ({ ...p, [k]: e.target.value }));
  const id = (k: string) => `${uid}-${k}`;
  const strip = (s: string) => s.replace(/\s*[(（].*[)）]\s*$/, "");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateInquiry(v, { requireType: custom });
    setErrors(errs);
    const first = (["name", "phone", "furnitureType", "message"] as const).find((k) => errs[k]);
    if (first) { setStatus("invalid"); document.getElementById(id(first))?.focus(); return; }
    const typeLabel = v.furnitureType === "other" ? f.other : v.furnitureType ? dict.categories[v.furnitureType as keyof typeof dict.categories] : undefined;
    const url = whatsappHref(buildInquiryMessage(f.whatsappIntro, [
      [f.name, v.name], [f.phone, v.phone], [f.furnitureType, custom ? typeLabel : undefined],
      [strip(f.dimensions), custom ? v.dimensions : undefined], [custom ? f.details : f.message, v.message],
    ]));
    if (!url) { setStatus("unconfigured"); return; }
    setStatus("opening");
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const err = (k: keyof InquiryErrors) => (errors[k] ? t(errors[k]!.key, errors[k]!.vars) : undefined);
  const a11y = (k: keyof InquiryErrors) => ({ id: id(k), "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${id(k)}-err` : undefined, "aria-required": true });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Field id={id("name")} label={f.name} error={err("name")}><input type="text" autoComplete="name" value={v.name} onChange={set("name")} className={inputCls} {...a11y("name")} /></Field>
      <Field id={id("phone")} label={f.phone} error={err("phone")}><input type="tel" autoComplete="tel" inputMode="tel" value={v.phone} onChange={set("phone")} className={inputCls} {...a11y("phone")} /></Field>
      {custom && (
        <>
          <Field id={id("furnitureType")} label={f.furnitureType} error={err("furnitureType")}>
            <select value={v.furnitureType} onChange={set("furnitureType")} className={inputCls} {...a11y("furnitureType")}>
              <option value="">{f.furnitureTypeChoose}</option>
              {categories.map((c) => <option key={c.key} value={c.key}>{dict.categories[c.key]}</option>)}
              <option value="other">{f.other}</option>
            </select>
          </Field>
          <Field id={id("dimensions")} label={f.dimensions} optional><input id={id("dimensions")} type="text" value={v.dimensions} onChange={set("dimensions")} className={inputCls} /></Field>
        </>
      )}
      <Field id={id("message")} label={custom ? f.details : f.message} error={err("message")}>
        <textarea rows={5} value={v.message} onChange={set("message")} placeholder={custom ? f.detailsPlaceholder : f.messagePlaceholder} className={inputCls} {...a11y("message")} />
      </Field>
      <button type="submit" className="inline-flex w-full items-center justify-center gap-2.5 rounded-ui bg-brand px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand-dark sm:w-auto">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />{f.send}
      </button>
      <p role={status === "unconfigured" || status === "invalid" ? "alert" : "status"} className={`text-sm ${status === "opening" ? "text-charcoal/70" : "text-brand-dark"}`}>
        {status === "invalid" && f.status.fixErrors}
        {status === "opening" && f.status.opening}
        {status === "unconfigured" && f.status.notConfigured}
      </p>
    </form>
  );
}
