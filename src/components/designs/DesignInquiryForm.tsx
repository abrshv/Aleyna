"use client";

import { useId, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { whatsappHref } from "@/config/business";
import { buildInquiryMessage } from "@/lib/inquiry";
import type { Locale } from "@/i18n/config";
import type { FurnitureDesign } from "@/data/furniture-designs";
import { furnitureDesignCopy } from "@/data/furniture-design-copy";

const fieldClass = "mt-2 w-full rounded-ui border border-charcoal/20 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-brand focus:outline-none";

export function DesignInquiryForm({ design, locale }: { design: FurnitureDesign; locale: Locale }) {
  const copy = furnitureDesignCopy[locale];
  const f = copy.form;
  const uid = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [finish, setFinish] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"idle" | "invalid" | "opening" | "unconfigured">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !phone.trim() || notes.trim().length < 5) {
      setStatus("invalid");
      return;
    }
    const message = buildInquiryMessage(f.intro, [
      [f.design, design.name[locale]],
      [f.code, design.code],
      [f.name, name],
      [f.phone, phone],
      [f.dimensions, dimensions],
      [f.finish, finish],
      [f.notes, notes],
    ]);
    const url = whatsappHref(message);
    if (!url) {
      setStatus("unconfigured");
      return;
    }
    setStatus("opening");
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor={`${uid}-name`} className="text-sm font-medium">{f.name} <span className="text-brand">*</span></label>
        <input id={`${uid}-name`} name="name" autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} className={fieldClass} />
      </div>
      <div>
        <label htmlFor={`${uid}-phone`} className="text-sm font-medium">{f.phone} <span className="text-brand">*</span></label>
        <input id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" required value={phone} onChange={(event) => setPhone(event.target.value)} className={fieldClass} />
      </div>
      <div>
        <label htmlFor={`${uid}-dimensions`} className="text-sm font-medium">{f.dimensions}</label>
        <input id={`${uid}-dimensions`} name="dimensions" value={dimensions} onChange={(event) => setDimensions(event.target.value)} className={fieldClass} placeholder="e.g. room size or preferred width" />
      </div>
      <div>
        <label htmlFor={`${uid}-finish`} className="text-sm font-medium">{f.finish}</label>
        <input id={`${uid}-finish`} name="finish" value={finish} onChange={(event) => setFinish(event.target.value)} className={fieldClass} />
      </div>
      <div>
        <label htmlFor={`${uid}-notes`} className="text-sm font-medium">{f.notes} <span className="text-brand">*</span></label>
        <textarea id={`${uid}-notes`} name="notes" required minLength={5} rows={4} value={notes} onChange={(event) => setNotes(event.target.value)} className={fieldClass} />
      </div>
      {status === "invalid" && <p role="alert" className="text-sm text-brand-dark">{f.required}</p>}
      {status === "unconfigured" && (
        <div role="status" className="border border-brand/25 bg-brand/5 p-4 text-sm leading-relaxed">
          <p>{f.unconfigured}</p>
          <Link href={`/${locale}/contact`} className="mt-2 inline-flex items-center gap-1 font-semibold text-brand underline underline-offset-4">
            {f.contactLink} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}
      {status === "opening" && <p role="status" className="text-sm text-charcoal/70">{f.opening}</p>}
      <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-ui bg-brand px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-brand-dark focus-visible:outline-offset-4">
        <MessageCircle className="h-4 w-4" aria-hidden="true" /> {f.submit}
      </button>
    </form>
  );
}
