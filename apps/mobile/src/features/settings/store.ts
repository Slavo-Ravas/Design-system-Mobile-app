import AsyncStorage from '@react-native-async-storage/async-storage';
import { Uniwind } from 'uniwind';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type Settings = {
  /** Null while nobody is signed in. */
  email: string | null;
  dark: boolean;
  notifications: boolean;
  signIn: (email: string) => void;
  signOut: () => void;
  setDark: (dark: boolean) => void;
  setNotifications: (notifications: boolean) => void;
};

/** What the phone remembers. Light is the default theme, whatever the phone is set to. Passwords are never kept. */
export const useSettings = create<Settings>()(
  persist(
    (set) => ({
      email: null,
      dark: false,
      notifications: true,
      signIn: (email) => set({ email }),
      signOut: () => set({ email: null }),
      setDark: (dark) => {
        Uniwind.setTheme(dark ? 'dark' : 'light');
        set({ dark });
      },
      setNotifications: (notifications) => set({ notifications }),
    }),
    {
      name: 'settings',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ email, dark, notifications }) => ({ email, dark, notifications }),
      onRehydrateStorage: () => (state) => Uniwind.setTheme(state?.dark ? 'dark' : 'light'),
    },
  ),
);

/** Turns on failing requests, to see how screens show an error. Not remembered. */
export const useDemo = create<{ failing: boolean; setFailing: (failing: boolean) => void }>()((set) => ({
  failing: false,
  setFailing: (failing) => set({ failing }),
}));
