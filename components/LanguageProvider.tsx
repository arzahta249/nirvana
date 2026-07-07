"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { dictionaries, LanguageCode, TranslationKey } from "../lib/dictionaries";

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>("id"); // Default ID
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedLang = localStorage.getItem("language") as LanguageCode;
    if (savedLang && Object.keys(dictionaries).includes(savedLang)) {
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: TranslationKey | any) => {
    // Fallback to English if translation is missing, otherwise return key
    const dict = dictionaries as Record<string, Record<string, string>>;
    return dict[language]?.[key] || dict["en"]?.[key] || key;
  };

  // Prevent hydration mismatch by returning a hidden state initially if needed
  // However, since we return context, it's fine. We just won't render children until mounted if we wanted perfect SSR sync, but context is safe.

  return (
    <LanguageContext.Provider value={{ language: mounted ? language : "id", setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
