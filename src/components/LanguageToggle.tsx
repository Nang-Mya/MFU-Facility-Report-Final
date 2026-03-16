import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      onClick={toggleLang}
      className="p-2 rounded-full hover:bg-primary-foreground/10 transition-colors text-sm font-semibold"
      aria-label="Toggle language"
    >
      {lang === "en" ? "EN" : "TH"}
    </button>
  );
}
