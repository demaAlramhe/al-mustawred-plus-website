"use client";

import { useLanguage } from "@/context/LanguageContext";
import { LOCALE_LABELS, type Locale } from "@/i18n/types";
import { cn } from "@/lib/utils";

const ORDER: Locale[] = ["ar", "he", "en"];

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className={cn(
        "flex items-center rounded-lg border border-gold/30 bg-dark/50 p-0.5 backdrop-blur-sm",
        compact && "scale-90"
      )}
      role="group"
      aria-label="Language"
    >
      {ORDER.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          className={cn(
            "rounded-md px-2.5 py-1.5 text-xs font-medium transition-all duration-200 md:px-3 md:text-sm",
            locale === code
              ? "bg-gold text-dark shadow-sm"
              : "text-cream/70 hover:text-cream"
          )}
        >
          {LOCALE_LABELS[code]}
        </button>
      ))}
    </div>
  );
}
