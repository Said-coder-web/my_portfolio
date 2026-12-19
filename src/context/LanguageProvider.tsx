import {useEffect, useState, type ReactNode} from "react";
import {LanguageContext, type LanguageMood} from "./languageContext";

const getInitialLanguage = (): LanguageMood => {
  const saved = localStorage.getItem("language");
  return saved === "ar" || saved === "en" ? saved : "en";
};

export function LanguageProvider({children}: {children: ReactNode}) {
  const [languageMood, setLanguageMood] =
    useState<LanguageMood>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.setAttribute("lang", languageMood);
    document.documentElement.setAttribute(
      "dir",
      languageMood === "ar" ? "rtl" : "ltr",
    );
    localStorage.setItem("language", languageMood);
  }, [languageMood]);

  return (
    <LanguageContext.Provider value={{languageMood, setLanguageMood}}>
      {children}
    </LanguageContext.Provider>
  );
}