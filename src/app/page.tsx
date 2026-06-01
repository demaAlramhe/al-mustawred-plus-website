"use client";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Categories } from "@/components/sections/Categories";
import { Contact } from "@/components/sections/Contact";
import { FAQ } from "@/components/sections/FAQ";
import { Hero } from "@/components/sections/Hero";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { Services } from "@/components/sections/Services";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { TargetAudience } from "@/components/sections/TargetAudience";
import { useLanguage } from "@/context/LanguageContext";
import { useEffect } from "react";

function DocumentMeta() {
  const { locale, t } = useLanguage();

  useEffect(() => {
    document.title = t.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t.meta.description);
  }, [locale, t]);

  return null;
}

export default function Home() {
  const { dir } = useLanguage();

  return (
    <div dir={dir}>
      <DocumentMeta />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChoose />
        <BeforeAfter />
        <Categories />
        <HowWeWork />
        <TargetAudience />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
