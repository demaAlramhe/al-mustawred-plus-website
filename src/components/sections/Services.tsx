"use client";

import { SectionDecor } from "@/components/decor/SectionDecor";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Card, CardBody, CardImageHeader } from "@/components/ui/Card";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useLanguage } from "@/context/LanguageContext";
import { IMAGES } from "@/lib/constants";

function CheckIcon() {
  return (
    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </span>
  );
}

export function Services() {
  const { t } = useLanguage();
  const services = [
    { ...t.services.service1, image: IMAGES.serviceProject },
    { ...t.services.service2, image: IMAGES.serviceRetail },
  ];

  return (
    <section id="services" className="section-padding relative overflow-hidden bg-white">
      <SectionDecor
        items={[
          { type: "cart", position: "top-start", size: "md" },
          { type: "growth", position: "bottom-end", size: "sm" },
        ]}
      />
      <div className="container-site relative z-10">
        <AnimateOnScroll>
          <SectionTitle title={t.services.title} />
        </AnimateOnScroll>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {services.map((service, i) => (
            <AnimateOnScroll key={service.title} delay={100 + i * 100}>
              <Card className="group flex h-full flex-col">
                <CardImageHeader src={service.image} alt={service.title} height="h-48 sm:h-52" />
                <CardBody className="flex flex-1 flex-col">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-dark text-sm font-bold text-gold">
                      0{i + 1}
                    </span>
                    <h3 className="font-display text-xl font-bold text-dark sm:text-2xl">
                      {service.title}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {service.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed text-dark/70 sm:text-base">
                        <CheckIcon />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardBody>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll delay={280}>
          <div className="relative mt-8 overflow-hidden rounded-2xl border border-gold/25 bg-dark p-6 sm:p-8 md:mt-10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(196,164,95,0.1)_0%,transparent_60%)]" />
            <p className="relative text-center text-sm leading-relaxed text-cream/90 sm:text-base md:text-lg">
              {t.services.notice}
            </p>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
