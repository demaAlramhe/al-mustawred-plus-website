"use client";

import { SectionDecor } from "@/components/decor/SectionDecor";
import { HeroBackground } from "@/components/sections/HeroBackground";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { useLanguage } from "@/context/LanguageContext";
import { IMAGES } from "@/lib/constants";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] items-center overflow-hidden bg-dark"
    >
      <HeroBackground />
      <SectionDecor
        tone="dark"
        items={[
          { type: "container", position: "top-end", size: "lg" },
          { type: "growth", position: "bottom-start", size: "md" },
        ]}
      />

      <div className="pointer-events-none absolute inset-y-0 start-0 z-[1] w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 end-0 z-[1] w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent" />

      <div className="container-site relative z-10 py-28 sm:py-32 lg:py-36">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="text-center lg:col-span-7 lg:text-start">
            <div className="opacity-0-start animate-fade-up hero-stagger-1 flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-4 py-2 text-xs font-semibold tracking-wider text-gold backdrop-blur-md sm:text-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                المستورد+
              </span>
            </div>

            <h1 className="opacity-0-start animate-fade-up hero-stagger-2 font-display mt-6 text-balance text-4xl font-bold leading-[1.15] text-cream sm:text-5xl lg:text-6xl xl:text-[3.5rem]">
              {t.hero.title}
              <span className="mt-2 block bg-gradient-to-r from-gold-light via-gold to-gold-dark bg-clip-text text-transparent rtl:bg-gradient-to-l">
                {t.hero.titleHighlight}
              </span>
            </h1>

            <p className="opacity-0-start animate-fade-up hero-stagger-3 mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg lg:mx-0 lg:text-xl">
              {t.hero.subtitle}
            </p>

            <p className="opacity-0-start animate-fade-up hero-stagger-4 mx-auto mt-4 max-w-xl text-sm text-cream/55 sm:text-base lg:mx-0">
              {t.hero.note}
            </p>

            <div className="opacity-0-start animate-fade-up hero-stagger-5 mt-8 flex justify-center lg:justify-start">
              <WhatsAppButton variant="outline" size="lg" className="min-w-[220px]">
                {t.hero.ctaQuote}
              </WhatsAppButton>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 border-t border-gold/15 pt-8 sm:grid-cols-4 sm:gap-4">
              {[
                { v: "+72", l: t.about.stats[0].label },
                { v: "+50", l: t.about.stats[1].label },
                { v: "+100", l: t.about.stats[2].label },
                { v: "+7", l: t.about.stats[3].label },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-xl border border-white/5 bg-white/5 px-3 py-3 text-center backdrop-blur-sm sm:px-4"
                >
                  <p className="font-display text-xl font-bold text-gold sm:text-2xl">
                    {s.v}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-tight text-cream/55 sm:text-xs">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="opacity-0-start animate-fade-up hero-stagger-4 relative">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-gold/20 to-transparent blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl border border-gold/25 shadow-2xl shadow-black/50">
                <SafeImage
                  src={IMAGES.heroSecondary}
                  alt=""
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="image-overlay-dark" />
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                    Al-Mustawred+
                  </p>
                  <p className="font-display mt-1 text-lg font-semibold text-cream">
                    {t.footer.tagline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 sm:block">
        <div className="flex flex-col items-center gap-2 text-gold/50">
          <span className="h-8 w-px bg-gradient-to-b from-gold/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
