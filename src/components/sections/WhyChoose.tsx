"use client";

import { SectionDecor } from "@/components/decor/SectionDecor";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Card, CardBody } from "@/components/ui/Card";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useLanguage } from "@/context/LanguageContext";

const ICONS = [
  /* سعر واضح */
  <svg key="1" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 8h6m-6 4h6m2 4H7a2 2 0 01-2-2V6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v8a2 2 0 01-2 2z" />
    <path strokeLinecap="round" d="M9 12h3" />
  </svg>,
  /* بدون وسطاء */
  <svg key="2" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
  </svg>,
  /* من الفكرة للبداية */
  <svg key="3" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m0 16v1m8-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7a4 4 0 100 8 4 4 0 000-8z" />
  </svg>,
  /* ميزانية */
  <svg key="4" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V6m0 12v-2m9-4a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>,
];

export function WhyChoose() {
  const { t } = useLanguage();

  return (
    <section
      id="why-choose"
      className="section-padding relative overflow-hidden bg-cream-dark/40"
    >
      <SectionDecor
        items={[
          { type: "growth", position: "top-start", size: "sm" },
          { type: "box", position: "bottom-end", size: "md" },
        ]}
      />

      <div className="container-site relative z-10">
        <AnimateOnScroll>
          <SectionTitle title={t.whyChoose.title} />
        </AnimateOnScroll>

        <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {t.whyChoose.cards.map((card, i) => (
            <AnimateOnScroll key={card.title} delay={80 + i * 70}>
              <Card className="group h-full">
                <CardBody>
                  <div className="mb-4 flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-gold/10 text-gold transition-colors group-hover:border-gold/50 group-hover:bg-gold group-hover:text-dark">
                      {ICONS[i]}
                    </span>
                    <span className="font-display text-lg font-bold text-dark sm:text-xl">
                      {card.title}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-dark/65 sm:text-base">
                    {card.text}
                  </p>
                </CardBody>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
