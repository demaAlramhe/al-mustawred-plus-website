"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Card, CardBody } from "@/components/ui/Card";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useLanguage } from "@/context/LanguageContext";
import { IMAGES } from "@/lib/constants";

export function TargetAudience() {
  const { t } = useLanguage();

  return (
    <section id="audience" className="section-padding bg-white">
      <div className="container-site">
        <AnimateOnScroll>
          <SectionTitle title={t.audience.title} />
        </AnimateOnScroll>

        <div className="grid gap-5 sm:gap-6 md:grid-cols-3">
          {t.audience.cards.map((card, i) => (
            <AnimateOnScroll key={card.title} delay={80 + i * 90}>
              <Card className="group flex h-full flex-col overflow-hidden">
                <div className="relative h-40 overflow-hidden sm:h-44">
                  <SafeImage
                    src={IMAGES.audience[i]}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent" />
                </div>
                <CardBody className="flex flex-1 flex-col">
                  <h3 className="font-display text-lg font-bold text-dark sm:text-xl">
                    {card.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-dark/65 sm:text-base">
                    {card.text}
                  </p>
                  <div className="mt-5 h-0.5 w-10 bg-gold transition-all duration-300 group-hover:w-full" />
                </CardBody>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
