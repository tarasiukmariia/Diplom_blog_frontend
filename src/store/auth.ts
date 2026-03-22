import { create } from "zustand";

interface AuthState {
  accessToken: string | null;
  guestMode: boolean;
  setToken: (token: string) => void;
  setGuestMode: (isGuest: boolean) => void;
  clear: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  guestMode: false,
  setToken: (token) => set({ accessToken: token, guestMode: false }),
  setGuestMode: (isGuest) => set({ guestMode: isGuest }),
  clear: () => set({ accessToken: null, guestMode: false }),
}));
