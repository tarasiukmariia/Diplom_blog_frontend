import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface AuthState {
  accessToken: string | null;
  guestMode: boolean;
  setToken: (token: string) => void;
  setGuestMode: (isGuest: boolean) => void;
  clear: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      guestMode: false,
      setToken: (token) => set({ accessToken: token, guestMode: false }),
      setGuestMode: (isGuest) => set({ guestMode: isGuest }),
      clear: () => set({ accessToken: null, guestMode: false }),
    }),
    {
      name: "auth-session",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({ guestMode: state.guestMode }),
    }
  )
);
