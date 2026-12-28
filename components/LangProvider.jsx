"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext } from "react";
import { pagePath, translator } from "@/lib/i18n";

const LangContext = createContext("ta");

/** Tells client components the page's language. Server components get it as the `lang` prop. */
export default function LangProvider({ lang, children }) {
  return <LangContext value={lang}>{children}</LangContext>;
}

export const useLang = () => useContext(LangContext);

/** t("தமிழ்", "English") for client components. */
export const useT = () => translator(useLang());

/** The current address without the language: "/about" on both "/about" and "/en/about". */
export const usePagePath = () => pagePath(usePathname());
