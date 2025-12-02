import React, { useState } from "react";
import { I18nContext } from "./context";

type Lang = "en" | "sw";

const translations: Record<Lang, Record<string, string>> = {
  en: {
    "nav.home": "Home",
    "nav.cars": "Browse Cars",
    "nav.myRentals": "My Rentals",
    "hero.title": "DRIVE LUXURY. LIVE FREEDOM.",
    "hero.subtitle":
      "Book high-end vehicles in Nairobi with flexible packages.",
  },
  sw: {
    "nav.home": "Nyumbani",
    "nav.cars": "Orodha ya Magari",
    "nav.myRentals": "Ukodishaji Wangu",
    "hero.title": "ENDESHA KWA HADHI. ISHI UHURU.",
    "hero.subtitle":
      "Kata tiketi ya magari ya kifahari Nairobi kwa mipango rahisi.",
  },
};



export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLang] = useState<Lang>("en");

  const t = (key: string) => translations[lang][key] ?? key;

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
};
