"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import en from "@/locales/en";
import ar from "@/locales/ar";

type LocaleType = "en" | "ar";

type LocaleDict = Record<string, unknown>;

const locales: Record<LocaleType, LocaleDict> = { en, ar };

export function useTranslation() {
  const [locale, setLocale] = useState<LocaleType>("en");
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const stored = localStorage.getItem("locale") as LocaleType | null;
    if (stored && (stored === "en" || stored === "ar")) {
      setLocale(stored);
    }
    const lang = searchParams.get("lang");
    if (lang === "en" || lang === "ar") {
      setLocale(lang);
      localStorage.setItem("locale", lang);
    }
  }, [pathname, searchParams]);

  const t = useCallback(
    (key: string): string => {
      const keys = key.split(".");
      let value: any = locales[locale];
      for (const k of keys) {
        value = value?.[k];
      }
      return typeof value === "string" ? value : key;
    },
    [locale]
  );

  return { t, locale, setLocale };
}
