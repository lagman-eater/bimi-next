// src/app/not-found.tsx

"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InDevelopmentPage from "@/components/ui/InDevelopmentPage";

import ruMessages from "../../messages/ru/translation.json";
import enMessages from "../../messages/en/translation.json";
import kgMessages from "../../messages/kg/translation.json";

type Lang = "en" | "ru" | "kg";

const messagesByLang = {
  ru: ruMessages,
  en: enMessages,
  kg: kgMessages,
};

export default function NotFound() {
  const pathname = usePathname();
  const langFromPath = pathname?.split("/")[1];

  const lang: Lang =
    langFromPath === "en" || langFromPath === "ru" || langFromPath === "kg"
      ? langFromPath
      : "ru";

  const messages = messagesByLang[lang];

  return (
    <div className="min-h-screen bg-background">
      <Header messages={messages} />

      <main className="pt-16 lg:pt-20 header:pt-[161px]">
        <InDevelopmentPage lang={lang} />
      </main>

      <Footer messages={messages} />
    </div>
  );
}
