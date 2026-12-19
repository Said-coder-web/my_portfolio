import {createContext} from "react";

export type LanguageMood = "en" | "ar";

export type LanguageContextType = {
  languageMood: LanguageMood;
  setLanguageMood: (lang: LanguageMood) => void;
};

export const LanguageContext = createContext<LanguageContextType | null>(null);