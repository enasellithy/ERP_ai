import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import api from "@/api/client";
import { AuthUser, LoginCredentials, RegisterData } from "@/types";

type AuthState = {
  user: AuthUser | null;
  token: string | null;
  locale: "en" | "ar";
  isAuthenticated: boolean;
  setLocale: (locale: "en" | "ar") => void;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  me: () => Promise<void>;
  initialize: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      locale: "en",
      isAuthenticated: false,

      setLocale: (locale: "en" | "ar") => set({ locale }),

      login: async (credentials: LoginCredentials) => {
        const response = await api.post("/auth/login", credentials);
        const { token, user } = response.data.data;
        set({ token, user, isAuthenticated: true });
      },

      register: async (data: RegisterData) => {
        const response = await api.post("/auth/register", data);
        const { token, user } = response.data.data;
        set({ token, user, isAuthenticated: true });
      },

      logout: () => {
        api.post("/auth/logout").catch(() => {});
        set({ token: null, user: null, isAuthenticated: false });
      },

      me: async () => {
        const response = await api.get("/auth/me");
        set({ user: response.data.data, isAuthenticated: true });
      },

      initialize: () => {
        const token =
          typeof window !== "undefined" ? localStorage.getItem("token") : null;
        if (token) {
          set({ token, isAuthenticated: true });
        }
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        locale: state.locale,
      }),
    }
  )
);
