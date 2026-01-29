"use client";

import { useLocalStorage } from "./useLocalStorage";

export interface SavedCountry {
  code: string;
  name: string;
  flag: string;
  savedAt: number;
}

export function useSavedCountries() {
  const [countries, setCountries] = useLocalStorage<SavedCountry[]>("savedCountries", []);

  const saveCountry = (country: Omit<SavedCountry, "savedAt">) => {
    setCountries((prev) => {
      if (prev.some((c) => c.code === country.code)) {
        return prev;
      }
      return [...prev, { ...country, savedAt: Date.now() }];
    });
  };

  const removeCountry = (code: string) => {
    setCountries((prev) => prev.filter((c) => c.code !== code));
  };

  const isCountrySaved = (code: string): boolean => {
    return countries.some((c) => c.code === code);
  };

  const clearCountries = () => {
    setCountries([]);
  };

  return {
    countries,
    saveCountry,
    removeCountry,
    isCountrySaved,
    clearCountries,
  };
}
