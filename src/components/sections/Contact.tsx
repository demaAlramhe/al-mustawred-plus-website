"use client";

import { FormEvent, useState } from "react";
import { SectionDecor } from "@/components/decor/SectionDecor";
import { SafeImage } from "@/components/ui/SafeImage";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useLanguage } from "@/context/LanguageContext";
import {
  buildFormWhatsAppMessage,
  type BudgetOption,
  type ServiceOption,
} from "@/i18n/translations";
import { IMAGES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { openWhatsApp } from "@/lib/whatsapp";

const BUDGET_KEYS: BudgetOption[] = ["under20", "20to50", "50to100", "over100"];
const SERVICE_KEYS: ServiceOption[] = [
  "buildProject",
  "equipStore",
  "priceQuote",
  "generalConsult",
];

export function Contact() {
  const { t, locale } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState<BudgetOption>("20to50");
  const [service, setService] = useState<ServiceOption>("generalConsult");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    openWhatsApp(
      buildFormWhatsAppMessage(locale, {
        name: name.trim(),
        phone: phone.trim(),
        budget,
        service,
      })
    );
  };

  const inputClass = cn(
    "w-full rounded-xl border border-gold/20 bg-white/5 px-4 py-3.5 text-cream",
    "placeholder:text-cream/35 transition-all",
    "focus:border-gold focus:bg-white/8 focus:outline-none focus:ring-1 focus:ring-gold/50"
  );

  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-dark">
      <div className="absolute inset-0">
        <SafeImage
          src={IMAGES.contact}
          alt=""
          className="h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-dark/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(196,164,95,0.1)_0%,transparent_55%)]" />
      </div>

      <SectionDecor
        tone="dark"
        items={[
          { type: "growth", position: "top-end", size: "md" },
          { type: "cart", position: "bottom-start", size: "sm" },
        ]}
      />

      <div className="container-site relative z-10">
        <AnimateOnScroll>
          <SectionTitle
            title={t.contact.title}
            subtitle={`${t.contact.subtitle} — ${t.contact.text}`}
            light
          />
        </AnimateOnScroll>

        <div className="mx-auto max-w-xl">
          <AnimateOnScroll delay={120}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-gold/20 bg-white/5 p-5 shadow-2xl backdrop-blur-md sm:p-8 md:p-10"
            >
              <div className="space-y-5">
                <Field label={t.contact.name} htmlFor="name">
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.placeholders.name}
                    className={inputClass}
                  />
                </Field>
                <Field label={t.contact.phone} htmlFor="phone">
                  <input
                    id="phone"
                    type="tel"
                    required
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.contact.placeholders.phone}
                    className={cn(inputClass, "text-start")}
                  />
                </Field>
                <Field label={t.contact.budget} htmlFor="budget">
                  <select
                    id="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value as BudgetOption)}
                    className={inputClass}
                  >
                    {BUDGET_KEYS.map((key) => (
                      <option key={key} value={key} className="bg-dark text-cream">
                        {t.contact.budgetOptions[key]}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={t.contact.service} htmlFor="service">
                  <select
                    id="service"
                    value={service}
                    onChange={(e) => setService(e.target.value as ServiceOption)}
                    className={inputClass}
                  >
                    {SERVICE_KEYS.map((key) => (
                      <option key={key} value={key} className="bg-dark text-cream">
                        {t.contact.serviceOptions[key]}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <button
                type="submit"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-green px-8 py-4 text-base font-semibold text-white shadow-lg shadow-green/20 transition-all duration-300 hover:bg-[#20bd5a] hover:shadow-green/30 sm:text-lg"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.883 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                {t.contact.submit}
              </button>
            </form>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-cream/85">
        {label}
      </label>
      {children}
    </div>
  );
}
