"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";

type SupportedLocale = "ko" | "en";

type ThemeLocaleContextValue = {
  theme: "light";
  locale: SupportedLocale;
  setLocale: (value: SupportedLocale) => void;
  toggleLocale: () => void;
};

const ThemeLocaleContext = createContext<ThemeLocaleContextValue | undefined>(
  undefined,
);

type ThemeLocaleProviderProps = {
  children: ReactNode;
  initialLocale?: SupportedLocale;
};

export function ThemeLocaleProvider({
  children,
  initialLocale = "ko",
}: ThemeLocaleProviderProps) {
  const [locale, setLocale] = useState<SupportedLocale>(initialLocale);
  useEffect(() => setLocale(initialLocale), [initialLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dataset.theme = "light";
  }, [locale]);

  const toggleLocale = useCallback(() => {
    setLocale(current => current === "ko" ? "en" : "ko");
  }, []);

  const value = useMemo<ThemeLocaleContextValue>(
    () => ({
      theme: "light",
      locale,
      setLocale,
      toggleLocale,
    }),
    [locale, setLocale, toggleLocale],
  );

  return (
    <ThemeLocaleContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeLocaleContext.Provider>
  );
}

export function useThemeLocale() {
  const context = useContext(ThemeLocaleContext);
  if (!context) {
    throw new Error("useThemeLocale must be used within ThemeLocaleProvider");
  }
  return context;
}

export function useOptionalThemeLocale() {
  return useContext(ThemeLocaleContext);
}
