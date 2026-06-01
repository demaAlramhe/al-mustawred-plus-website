"use client";

import { AccessibilityWidget } from "@/components/accessibility/AccessibilityWidget";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { AccessibilityProvider } from "@/context/AccessibilityContext";
import { LanguageProvider } from "@/context/LanguageContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <AccessibilityProvider>
        {children}
        <AccessibilityWidget />
        <FloatingWhatsApp />
      </AccessibilityProvider>
    </LanguageProvider>
  );
}
