'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ActiveTab, AIModelId, UserProfile } from '@/types';

const DEFAULT_PROFILE: UserProfile = {
  age: 28,
  gender: 'male',
  state: 'Maharashtra',
  district: 'Pune',
  income: '1L-3L',
  category: 'obc',
  occupation: 'farmer',
  maritalStatus: 'married',
  areaType: 'rural',
  hasAadhaar: true,
  hasPan: true,
  hasRationCard: true,
  hasBankAccount: true,
  hasIncomeCertificate: false,
  hasCasteCertificate: true,
  hasDomicileCertificate: true,
  hasLandRecords: true,
  isCompleted: true,
};

interface UIStore {
  activeTab: ActiveTab;
  isSidebarOpen: boolean;
  selectedModel: AIModelId;
  customApiKey: string;
  isProfileModalOpen: boolean;
  userProfile: UserProfile;
  setActiveTab: (tab: ActiveTab) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setSelectedModel: (model: AIModelId) => void;
  setCustomApiKey: (key: string) => void;
  setProfileModalOpen: (open: boolean) => void;
  setUserProfile: (profile: UserProfile) => void;
  updateUserProfile: (partial: Partial<UserProfile>) => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      activeTab: 'chat',
      isSidebarOpen: true,
      selectedModel: 'auto',
      customApiKey: '',
      isProfileModalOpen: false,
      userProfile: DEFAULT_PROFILE,
      setActiveTab: (tab) => set({ activeTab: tab }),
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      setSidebarOpen: (open) => set({ isSidebarOpen: open }),
      setSelectedModel: (selectedModel) => set({ selectedModel }),
      setCustomApiKey: (customApiKey) => set({ customApiKey }),
      setProfileModalOpen: (isProfileModalOpen) => set({ isProfileModalOpen }),
      setUserProfile: (userProfile) => {
        if (typeof window !== 'undefined') {
          localStorage.setItem('govai-profile', JSON.stringify(userProfile));
        }
        set({ userProfile });
      },
      updateUserProfile: (partial) =>
        set((state) => {
          const next = { ...state.userProfile, ...partial };
          if (typeof window !== 'undefined') {
            localStorage.setItem('govai-profile', JSON.stringify(next));
          }
          return { userProfile: next };
        }),
    }),
    {
      name: 'govai-ui-settings',
      partialize: (state) => ({
        selectedModel: state.selectedModel,
        customApiKey: state.customApiKey,
        userProfile: state.userProfile,
      }),
    }
  )
);
