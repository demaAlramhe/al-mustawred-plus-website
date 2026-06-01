"use client";

import { useState } from "react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Card } from "@/components/ui/Card";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export function FAQ() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-cream pattern-dots">
      <div className="container-site max-w-3xl">
        <AnimateOnScroll>
          <SectionTitle title={t.faq.title} />
        </AnimateOnScroll>

        <div className="space-y-3">
          {t.faq.items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <AnimateOnScroll key={item.question} delay={60 + i * 50}>
                <Card
                  hover={!isOpen}
                  className={cn(isOpen && "border-gold/35 shadow-md shadow-gold/5")}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-start justify-between gap-4 px-5 py-5 text-start sm:px-7 sm:py-6"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display pe-2 text-base font-semibold leading-snug text-dark sm:text-lg">
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                        isOpen
                          ? "rotate-180 border-gold bg-gold text-dark"
                          : "border-gold/30 text-gold"
                      )}
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-in-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-gold/10 px-5 pb-5 text-sm leading-relaxed text-dark/65 sm:px-7 sm:pb-6 sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </Card>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
