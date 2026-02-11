import { create } from "zustand";

interface UserData {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "user";
}

interface AuthState {
  isAuth: boolean;
  userData: UserData | null;

  setAuth: (user: UserData) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuth: false,
  userData: null,

  setAuth: (user) =>
    set({
      isAuth: true,
      userData: user,
    }),

  logout: () =>
    set({
      isAuth: false,
      userData: null,
    }),
}));
