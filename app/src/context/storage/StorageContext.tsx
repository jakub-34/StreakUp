import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { STORAGE_KEYS } from './keys';
import type { LanguageCode, ThemeMode } from './types';
import { saveLocalStorage } from './localStorage';

type StorageContextValue = {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;

  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;

  onboardingCompleted: boolean;
  setOnboardingCompleted: (completed: boolean) => void;
};

const StorageContext = createContext<StorageContextValue | undefined>(undefined);

const DEFAULT_LANGUAGE: LanguageCode = 'sk';
const DEFAULT_THEME: ThemeMode = 'light';
const DEFAULT_ONBOARDING_COMPLETED = false;

export const StorageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(DEFAULT_LANGUAGE);
  const [theme, setThemeState] = useState<ThemeMode>(DEFAULT_THEME);
  const [onboardingCompleted, setOnboardingCompletedState] = useState<boolean>(
    DEFAULT_ONBOARDING_COMPLETED
  );

  useEffect(() => {
    const storedLanguage = saveLocalStorage.getItem(STORAGE_KEYS.language);
    const storedTheme = saveLocalStorage.getItem(STORAGE_KEYS.theme);
    const storedOnboarding = saveLocalStorage.getItem(STORAGE_KEYS.onboardingCompleted);

    if (storedLanguage) setLanguageState(storedLanguage);
    if (storedTheme) setThemeState(storedTheme);
    if (typeof storedOnboarding === 'boolean') setOnboardingCompletedState(storedOnboarding);
  }, []);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    saveLocalStorage.setItem(STORAGE_KEYS.language, lang);
  };

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
    saveLocalStorage.setItem(STORAGE_KEYS.theme, mode);
  };

  const setOnboardingCompleted = (completed: boolean) => {
    setOnboardingCompletedState(completed);
    saveLocalStorage.setItem(STORAGE_KEYS.onboardingCompleted, completed);
  };

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      theme,
      setTheme,
      onboardingCompleted,
      setOnboardingCompleted,
    }),
    [language, theme, onboardingCompleted]
  );

  return <StorageContext.Provider value={value}>{children}</StorageContext.Provider>;
};

export const useStorage = (): StorageContextValue => {
  const ctx = useContext(StorageContext);
  if (!ctx) {
    throw new Error('useStorage must be used within <StorageProvider>');
  }
  return ctx;
};
