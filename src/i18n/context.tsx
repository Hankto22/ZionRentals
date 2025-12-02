import { createContext } from "react";

type Lang = "en" | "sw";

type I18nCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
};

export const I18nContext = createContext<I18nCtx | null>(null);