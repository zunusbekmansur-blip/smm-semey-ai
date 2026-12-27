"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { plans } from "@/data/pricing";
import { services } from "@/data/services";
import { leadMessage, validateLead, type Lead, type LeadErrors } from "@/lib/lead";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./brand-icons";
import { buttonClass } from "./button";

const empty: Lead = { name: "", business: "", phone: "", service: "", comment: "" };
const planOption = (name: string) => `Тариф ${name}`;

const field =
  "w-full rounded-lg border border-white/30 bg-bg px-4 py-3 text-white transition-colors placeholder:text-muted hover:border-white/60 aria-invalid:border-[#ff8f8f]";

function Field({ id, label, optional, error, children }: {
  id: string; label: string; optional?: boolean; error?: string; children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium">
        {label} {optional && <span className="font-normal text-muted">(необязательно)</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-[0.9375rem] text-[#ff9d9d]">{error}</p>}
    </div>
  );
}

export function LeadForm() {
  const uid = useId();
  const form = useRef<HTMLFormElement>(null);
  const [lead, setLead] = useState<Lead>(empty);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [sentUrl, setSentUrl] = useState("");

  // Кнопка «Заказать» на услуге или тарифе заранее выбирает нужный пункт
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const service = services.find((s) => s.slug === query.get("service"))?.title;
    const plan = plans.find((p) => p.slug === query.get("plan"))?.name;
    const picked = service ?? (plan && planOption(plan));
    if (picked) setLead((l) => ({ ...l, service: picked }));
  }, []);

  const bind = (key: keyof Lead) => ({
    id: `${uid}-${key}`,
    name: key,
    value: lead[key],
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${uid}-${key}-error` : undefined,
    onChange: (e: { target: { value: string } }) => {
      setLead({ ...lead, [key]: e.target.value });
      setErrors({ ...errors, [key]: undefined });
      setSentUrl("");
    },
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateLead(lead);
    setErrors(found);
    const first = (Object.keys(empty) as (keyof Lead)[]).find((k) => found[k]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const url = whatsappLink(leadMessage(lead));
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-5 rounded-xl bg-panel p-5 text-white sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${uid}-name`} label="Имя" error={errors.name}>
          <input {...bind("name")} autoComplete="name" className={field} />
        </Field>
        <Field id={`${uid}-phone`} label="Контактный номер" error={errors.phone}>
          <input {...bind("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 700 000 00 00" className={field} />
        </Field>
      </div>
      <Field id={`${uid}-business`} label="Название бизнеса" optional>
        <input {...bind("business")} autoComplete="organization" className={field} />
      </Field>
      <Field id={`${uid}-service`} label="Интересующая услуга" error={errors.service}>
        <select {...bind("service")} className={field}>
          <option value="">Выберите из списка</option>
          <option>Нужен совет</option>
          <optgroup label="Услуги">
            {services.map((s) => <option key={s.slug}>{s.title}</option>)}
          </optgroup>
          <optgroup label="Тарифы">
            {plans.map((p) => <option key={p.slug}>{planOption(p.name)}</option>)}
          </optgroup>
        </select>
      </Field>
      <Field id={`${uid}-comment`} label="Комментарий" optional>
        <textarea {...bind("comment")} rows={3} maxLength={800} placeholder="Чем занимаетесь и что хотите сделать" className={`${field} resize-y`} />
      </Field>
      <div>
        <button type="submit" className={buttonClass("primary", "w-full")}>
          <WhatsAppIcon className="size-5" /> Отправить в WhatsApp
        </button>
        <div aria-live="polite" className="mt-3 text-[0.9375rem] text-muted">
          {sentUrl ? (
            <p className="text-white">
              Сообщение готово, нажмите «Отправить» в WhatsApp. Если он не открылся,{" "}
              <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="text-sky underline underline-offset-4">
                откройте чат по ссылке
              </a>.
            </p>
          ) : (
            <p>Откроется WhatsApp с готовым текстом. На сайте данные не сохраняются.</p>
          )}
        </div>
      </div>
    </form>
  );
}
