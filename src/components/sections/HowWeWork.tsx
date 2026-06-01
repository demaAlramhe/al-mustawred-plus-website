"use client";

import { SectionDecor } from "@/components/decor/SectionDecor";
import { SafeImage } from "@/components/ui/SafeImage";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useLanguage } from "@/context/LanguageContext";
import { IMAGES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const STEP_ICONS = [
  /* تواصل */
  (className: string) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
  /* ميزانية */
  (className: string) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V6m0 12v-2m9-4a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  /* بحث */
  (className: string) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  /* خطة / عرض */
  (className: string) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  /* تنفيذ */
  (className: string) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
];

function TimelineStep({
  step,
  index,
  variant,
}: {
  step: { num: string; title: string; text: string };
  index: number;
  variant: "horizontal" | "vertical";
}) {
  const renderIcon = STEP_ICONS[index] ?? STEP_ICONS[0];

  return (
    <AnimateOnScroll delay={80 + index * 90} className={cn(variant === "horizontal" && "flex-1 min-w-0")}>
      <div
        className={cn(
          "group relative",
          variant === "vertical" && "flex gap-4 sm:gap-5"
        )}
      >
        {/* نقطة على الخط — عمودي */}
        {variant === "vertical" && (
          <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center">
            <div className="timeline-node flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold/50 bg-dark shadow-lg shadow-gold/10 transition-all duration-300 group-hover:border-gold group-hover:shadow-gold/25">
              {renderIcon("h-5 w-5 text-gold")}
            </div>
          </div>
        )}

        <div className={cn("flex-1", variant === "horizontal" && "text-center")}>
          {/* أفقي: أيقونة فوق */}
          {variant === "horizontal" && (
            <div className="relative z-10 mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold/50 bg-dark shadow-lg shadow-gold/10 transition-all duration-300 group-hover:scale-105 group-hover:border-gold group-hover:shadow-gold/25">
              {renderIcon("h-6 w-6 text-gold")}
              <span className="absolute -bottom-1 -end-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-dark">
                {index + 1}
              </span>
            </div>
          )}

          <span
            className={cn(
              "font-display text-xs font-semibold tracking-wider text-gold/60",
              variant === "vertical" && "mb-1 block"
            )}
          >
            {step.num}
          </span>
          <h3
            className={cn(
              "font-display font-bold text-cream transition-colors group-hover:text-gold",
              variant === "horizontal"
                ? "text-sm leading-snug sm:text-base"
                : "text-lg sm:text-xl"
            )}
          >
            {step.title}
          </h3>
          <p
            className={cn(
              "mt-2 leading-relaxed text-cream/60",
              variant === "horizontal" ? "text-xs sm:text-sm" : "text-sm sm:text-base"
            )}
          >
            {step.text}
          </p>
        </div>
      </div>
    </AnimateOnScroll>
  );
}

export function HowWeWork() {
  const { t } = useLanguage();
  const steps = t.howWeWork.steps;

  return (
    <section
      id="how-we-work"
      className="section-padding relative overflow-hidden bg-dark"
    >
      <div className="absolute inset-0">
        <SafeImage
          src={IMAGES.howWeWork}
          alt=""
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-dark/92" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(196,164,95,0.12)_0%,transparent_55%)]" />
      </div>

      <SectionDecor
        tone="dark"
        items={[
          { type: "box", position: "top-start", size: "sm" },
          { type: "container", position: "bottom-end", size: "md" },
        ]}
      />

      <div className="container-site relative z-10">
        <AnimateOnScroll>
          <SectionTitle title={t.howWeWork.title} light />
        </AnimateOnScroll>

        {/* Timeline أفقي — ديسكتوب */}
        <div className="relative hidden xl:block">
          <div className="absolute start-[10%] end-[10%] top-7 h-0.5 overflow-hidden rounded-full bg-gold/15">
            <div className="timeline-progress h-full w-full origin-start bg-gradient-to-r from-gold/80 via-gold to-gold/40" />
          </div>
          <div className="flex gap-3">
            {steps.map((step, i) => (
              <TimelineStep key={step.num} step={step} index={i} variant="horizontal" />
            ))}
          </div>
        </div>

        {/* Timeline أفقي مع scroll — تابلت */}
        <div className="relative hidden lg:block xl:hidden">
          <div className="overflow-x-auto pb-4 scrollbar-none">
            <div className="relative min-w-[900px] px-4">
              <div className="absolute start-8 end-8 top-7 h-0.5 bg-gold/20" />
              <div className="flex gap-2">
                {steps.map((step, i) => (
                  <div key={step.num} className="w-[180px] shrink-0">
                    <TimelineStep step={step} index={i} variant="horizontal" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Timeline عمودي — موبايل */}
        <div className="relative lg:hidden">
          <div className="absolute top-6 bottom-6 start-6 w-0.5 bg-gradient-to-b from-gold/50 via-gold/30 to-gold/10" />
          <div className="space-y-10">
            {steps.map((step, i) => (
              <TimelineStep key={step.num} step={step} index={i} variant="vertical" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
