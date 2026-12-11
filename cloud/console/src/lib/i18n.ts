/** 简体中文 first, English second; both tables in locales.ts carry the same keys
 *  (locales.test.ts checks). The language follows the browser's, is kept once chosen,
 *  and `useT()` hands the page its table. */

import { createContext, useContext } from "react";
import { ar, en, fa, zh, type Lang, type Strings } from "./locales";

export const LANG_KEY = "nm.admin.lang";

export const initialLang = (): Lang => {
  const stored = localStorage.getItem(LANG_KEY);
  if (stored === "zh" || stored === "en" || stored === "fa" || stored === "ar") return stored;
  const system = (navigator.language || "").toLowerCase();
  if (system.startsWith("zh")) return "zh";
  if (system.startsWith("fa")) return "fa";
  if (system.startsWith("ar")) return "ar";
  return "en";
};

export const tableOf = (lang: Lang): Strings => ({ zh, en, fa, ar })[lang];

export const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "zh", setLang: () => undefined });

export const useLang = () => useContext(LangContext);
export const useT = (): Strings => tableOf(useContext(LangContext).lang);
export const useZh = (): boolean => useContext(LangContext).lang === "zh";

/** A label from a {key: label} map, falling back to the key. */
export const nameOf = (map: Record<string, string>, key: string | null | undefined): string => (key ? map[key] || key : "");
