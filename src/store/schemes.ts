'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GovernmentScheme, UserProfile } from '@/types';

interface SchemesStore {
  schemes: GovernmentScheme[];
  shortlistedIds: string[];
  isLoading: boolean;
  lastFetchedFor: string | null; // userId
  setSchemes: (schemes: GovernmentScheme[]) => void;
  setLoading: (loading: boolean) => void;
  toggleShortlist: (schemeId: string) => void;
  isShortlisted: (schemeId: string) => boolean;
  setLastFetchedFor: (userId: string) => void;
  clearSchemes: () => void;
}

export const useSchemesStore = create<SchemesStore>()(
  persist(
    (set, get) => ({
      schemes: [],
      shortlistedIds: [],
      isLoading: false,
      lastFetchedFor: null,

      setSchemes: (schemes) => set({ schemes }),
      setLoading: (loading) => set({ isLoading: loading }),

      toggleShortlist: (schemeId) => {
        set((state) => {
          const isIn = state.shortlistedIds.includes(schemeId);
          return {
            shortlistedIds: isIn
              ? state.shortlistedIds.filter((id) => id !== schemeId)
              : [...state.shortlistedIds, schemeId],
          };
        });
      },

      isShortlisted: (schemeId) => get().shortlistedIds.includes(schemeId),

      setLastFetchedFor: (userId) => set({ lastFetchedFor: userId }),

      clearSchemes: () => set({ schemes: [], shortlistedIds: [], lastFetchedFor: null }),
    }),
    {
      name: 'govai-schemes',
    }
  )
);
