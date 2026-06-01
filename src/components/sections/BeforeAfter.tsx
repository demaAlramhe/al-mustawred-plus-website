"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

function XIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={cn("h-8 w-8 text-gold", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  );
}

export function BeforeAfter() {
  const { t, rtl } = useLanguage();
  const { before, after } = t.beforeAfter;

  return (
    <section
      id="before-after"
      className="section-padding relative overflow-hidden bg-dark"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,164,95,0.08)_0%,transparent_65%)]" />

      <div className="container-site relative z-10">
        <AnimateOnScroll>
          <SectionTitle title={t.beforeAfter.title} light />
        </AnimateOnScroll>

        <div className="relative grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch lg:gap-8">
          {/* قبل */}
          <AnimateOnScroll delay={80}>
            <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8">
              <h3 className="font-display mb-6 flex items-center gap-2 text-lg font-bold text-cream/70 sm:text-xl">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cream/10 text-cream/50">
                  <XIcon />
                </span>
                {before.label}
              </h3>
              <ul className="space-y-4">
                {before.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-cream/50 sm:text-base"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-cream/15 bg-cream/5 text-cream/40">
                      <XIcon />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimateOnScroll>

          {/* سهم */}
          <AnimateOnScroll delay={160} className="flex items-center justify-center py-2 lg:py-0">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-gold/10 shadow-lg shadow-gold/10">
              <ArrowIcon className={cn(rtl ? "rotate-180" : "")} />
            </div>
          </AnimateOnScroll>

          {/* بعد */}
          <AnimateOnScroll delay={120}>
            <div className="h-full rounded-2xl border border-gold/35 bg-gradient-to-br from-gold/15 via-gold/5 to-transparent p-6 shadow-lg shadow-gold/5 sm:p-8">
              <h3 className="font-display mb-6 flex items-center gap-2 text-lg font-bold text-gold sm:text-xl">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold text-dark">
                  <CheckIcon />
                </span>
                {after.label}
              </h3>
              <ul className="space-y-4">
                {after.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-cream/90 sm:text-base"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-dark">
                      <CheckIcon />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
