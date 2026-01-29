"use client";

import { useLocalStorage } from "./useLocalStorage";

export interface RecentSearch {
  id: string;
  destination: string;
  destinationCode: string;
  documentType: string;
  timestamp: number;
}

const MAX_RECENT_SEARCHES = 10;

export function useRecentSearches() {
  const [searches, setSearches] = useLocalStorage<RecentSearch[]>("recentSearches", []);

  const addSearch = (search: Omit<RecentSearch, "id" | "timestamp">) => {
    setSearches((prev) => {
      const filtered = prev.filter(
        (s) =>
          !(s.destinationCode === search.destinationCode && s.documentType === search.documentType)
      );

      const newSearch: RecentSearch = {
        ...search,
        id: `${search.destinationCode}-${Date.now()}`,
        timestamp: Date.now(),
      };

      return [newSearch, ...filtered].slice(0, MAX_RECENT_SEARCHES);
    });
  };

  const removeSearch = (id: string) => {
    setSearches((prev) => prev.filter((s) => s.id !== id));
  };

  const clearSearches = () => {
    setSearches([]);
  };

  return {
    searches,
    addSearch,
    removeSearch,
    clearSearches,
  };
}
