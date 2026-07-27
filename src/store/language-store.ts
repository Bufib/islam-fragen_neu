import { AppLanguage } from "@/utils/types";
import "expo-sqlite/localStorage/install";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type LanguageState = {
  language: AppLanguage | null;
  hasHydrated: boolean;

  setLanguage: (language: AppLanguage) => void;
  clearLanguage: () => void;
  setHasHydrated: (hasHydrated: boolean) => void;
};

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      // No language selected yet
      language: null,
      hasHydrated: false,

      setLanguage: (language) => {
        set({ language });
      },

      clearLanguage: () => {
        set({ language: null });
      },

      setHasHydrated: (hasHydrated) => {
        set({ hasHydrated });
      },
    }),
    {
      name: "language-storage",

      storage: createJSONStorage(() => globalThis.localStorage),

      partialize: (state) => ({
        language: state.language,
      }),

      onRehydrateStorage: (state) => {
        return (_rehydratedState, error) => {
          if (error) {
            console.error("Failed to load the persisted language:", error);
          }

          state.setHasHydrated(true);
        };
      },
    },
  ),
);
