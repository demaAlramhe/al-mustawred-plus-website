import { cn } from "@/lib/utils";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  light?: boolean;
  align?: "center" | "start";
  className?: string;
}

export function SectionTitle({
  title,
  subtitle,
  eyebrow,
  light = false,
  align = "center",
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "mb-10 md:mb-14",
        align === "center" ? "text-center" : "text-start",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 text-xs font-semibold uppercase tracking-[0.2em]",
            light ? "text-gold" : "text-gold-dark"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-balance text-3xl font-bold leading-snug tracking-tight sm:text-4xl lg:text-[2.75rem]",
          light ? "text-cream" : "text-dark"
        )}
      >
        {title}
      </h2>
      <div className={cn("gold-line mt-5", align === "start" && "mx-0")} />
      {subtitle && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base leading-relaxed sm:text-lg",
            align === "center" && "mx-auto",
            light ? "text-cream/75" : "text-dark/65"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
