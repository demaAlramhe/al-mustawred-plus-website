"use client";

import { SectionDecor } from "@/components/decor/SectionDecor";
import { SafeImage } from "@/components/ui/SafeImage";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Card, CardBody } from "@/components/ui/Card";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useLanguage } from "@/context/LanguageContext";
import { IMAGES } from "@/lib/constants";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section-padding relative overflow-hidden bg-cream pattern-dots">
      <SectionDecor
        items={[
          { type: "box", position: "top-end", size: "md" },
          { type: "container", position: "bottom-start", size: "sm" },
        ]}
      />
      <div className="container-site relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <AnimateOnScroll>
            <div className="group relative overflow-hidden rounded-2xl border border-gold/20 shadow-xl">
              <SafeImage
                src={IMAGES.about}
                alt=""
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105 lg:aspect-square"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/30 to-transparent" />
            </div>
          </AnimateOnScroll>

          <div className="flex flex-col items-center text-center">
            <AnimateOnScroll delay={80} className="w-full">
              <SectionTitle title={t.about.title} align="center" className="mb-6 md:mb-8" />
            </AnimateOnScroll>
            <AnimateOnScroll delay={160} className="w-full max-w-xl">
              <p className="text-base leading-[1.8] text-dark/75 sm:text-lg">
                {t.about.text}
              </p>
            </AnimateOnScroll>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:mt-16 lg:grid-cols-4">
          {t.about.stats.map((stat, i) => (
            <AnimateOnScroll key={stat.label} delay={120 + i * 70}>
              <Card className="group text-center">
                <CardBody className="py-6 sm:py-8">
                  <p className="font-display text-3xl font-bold text-gold sm:text-4xl">
                    {stat.value}
                  </p>
                  <div className="mx-auto mt-3 h-px w-8 bg-gold/40 transition-all duration-300 group-hover:w-16" />
                  <p className="mt-3 text-xs font-medium leading-snug text-dark/65 sm:text-sm">
                    {stat.label}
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
