"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useLanguage } from "@/context/LanguageContext";
import { IMAGES } from "@/lib/constants";

export function Categories() {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-cream-dark/50 pattern-grid">
      <div className="container-site">
        <AnimateOnScroll>
          <SectionTitle title={t.categories.title} subtitle={t.categories.note} />
        </AnimateOnScroll>

        <div className="mt-2 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {t.categories.items.map((item, i) => (
            <AnimateOnScroll key={item} delay={60 + i * 40}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-gold/15 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-gold/35 hover:shadow-xl hover:shadow-gold/10 sm:aspect-[3/4]">
                <SafeImage
                  src={IMAGES.categories[i]}
                  alt={item}
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                  imgClassName="group-hover:scale-110 transition-transform duration-700"
                />
                <div className="image-overlay-card" />
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                  <p className="font-display text-sm font-semibold text-cream sm:text-base">
                    {item}
                  </p>
                  <div className="mt-2 h-0.5 w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
