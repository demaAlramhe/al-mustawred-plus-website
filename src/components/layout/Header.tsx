"use client";

import { useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const NAV_IDS = [
  { key: "about" as const, id: "about" },
  { key: "services" as const, id: "services" },
  { key: "whyChoose" as const, id: "why-choose" },
  { key: "beforeAfter" as const, id: "before-after" },
  { key: "howWeWork" as const, id: "how-we-work" },
  { key: "audience" as const, id: "audience" },
  { key: "faq" as const, id: "faq" },
];

export function Header() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-gold/10 bg-dark/95 py-2.5 shadow-lg shadow-black/30 backdrop-blur-xl"
          : "bg-gradient-to-b from-dark/90 via-dark/40 to-transparent py-4 md:py-5"
      )}
    >
      <div className="container-site flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          className="group shrink-0 text-start"
        >
          <span className="font-display text-lg font-bold sm:text-xl md:text-2xl">
            <span className="text-gold transition-colors group-hover:text-gold-light">
              المستورد
            </span>
            <span className="text-cream">+</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex xl:gap-2">
          {NAV_IDS.map(({ key, id }) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollTo(id)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-cream/75 transition-colors hover:bg-white/5 hover:text-gold xl:px-4"
            >
              {t.nav[key]}
            </button>
          ))}
        </nav>

        <div className="hidden lg:block">
          <LanguageSwitcher />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher compact />
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className={cn(
              "relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border transition-colors",
              menuOpen
                ? "border-gold bg-gold/10"
                : "border-gold/25 bg-dark/50"
            )}
            aria-label={menuOpen ? "Close" : "Menu"}
            aria-expanded={menuOpen}
          >
            <span
              className={cn(
                "h-0.5 w-5 bg-gold transition-all duration-300",
                menuOpen && "translate-y-2 rotate-45"
              )}
            />
            <span
              className={cn(
                "h-0.5 w-5 bg-gold transition-all duration-300",
                menuOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "h-0.5 w-5 bg-gold transition-all duration-300",
                menuOpen && "-translate-y-2 -rotate-45"
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-dark/98 backdrop-blur-xl transition-all duration-300 lg:hidden",
          menuOpen
            ? "visible opacity-100"
            : "invisible opacity-0 pointer-events-none"
        )}
      >
        <nav className="flex flex-1 flex-col items-center justify-center gap-1 px-6">
          {NAV_IDS.map(({ key, id }) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollTo(id)}
              className="w-full max-w-xs rounded-xl py-4 text-center font-display text-xl font-semibold text-cream transition-colors hover:bg-white/5 hover:text-gold"
            >
              {t.nav[key]}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
