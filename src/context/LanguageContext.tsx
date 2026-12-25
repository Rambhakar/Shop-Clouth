
import {
   createContext,
   useContext,
   useState,
   useCallback,
   useMemo,
   type ReactNode,
} from "react";

import type { Language } from "../types";

interface LanguageContextType {
   language: Language;
   setLanguage: (language: Language) => void;
   toggleLanguage: () => void;
   t: (english: string, hindi: string) => string;
   isHindi: boolean;
}

const LanguageContext = createContext<
   LanguageContextType | undefined
>(undefined);

interface LanguageProviderProps {
   children: ReactNode;
}

export const LanguageProvider = ({
   children,
}: LanguageProviderProps) => {
   const [language, setLanguageState] = useState<Language>(
      () => {
         const savedLanguage = localStorage.getItem(
            "shop-clouth-language"
         );

         return savedLanguage === "hi" ? "hi" : "en";
      }
   );

   const setLanguage = useCallback((newLanguage: Language) => {
      setLanguageState(newLanguage);

      localStorage.setItem(
         "shop-clouth-language",
         newLanguage
      );

      document.documentElement.lang = newLanguage;
   }, []);

   const toggleLanguage = useCallback(() => {
      setLanguage(language === "en" ? "hi" : "en");
   }, [language, setLanguage]);

   const t = useCallback(
      (english: string, hindi: string) => {
         return language === "hi" ? hindi : english;
      },
      [language]
   );

   const isHindi = language === "hi";

   const value = useMemo(
      () => ({
         language,
         setLanguage,
         toggleLanguage,
         t,
         isHindi,
      }),
      [language, setLanguage, toggleLanguage, t, isHindi]
   );

   return (
      <LanguageContext.Provider value={value}>
         {children}
      </LanguageContext.Provider>
   );
};

export const useLanguage = () => {
   const context = useContext(LanguageContext);

   if (!context) {
      throw new Error(
         "useLanguage must be used inside LanguageProvider"
      );
   }

   return context;
};

