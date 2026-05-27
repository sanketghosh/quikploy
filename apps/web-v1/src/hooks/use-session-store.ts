import { create } from "zustand";

// local modules
import { authClient } from "@/lib/auth-client";
import type { AuthErrorType, LoggedInUserType, SessionType } from "@/types";

type SessionState = {
  user_data: LoggedInUserType | null;
  session: SessionType | null;
  loading: boolean;
  error: string | null;
  fetchSession: () => Promise<void>;
  clearSession: () => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  user_data: null,
  session: null,
  loading: true,
  error: null,
  fetchSession: async () => {
    set({ loading: true, error: null });

    const { data, error } = await authClient.getSession();

    if (error) {
      set({
        user_data: null,
        session: null,
        loading: false,
        error: error.message,
      });
      return;
    }

    set({
      user_data: data?.user ?? null,
      session: data?.session ?? null,
      loading: false,
      error: null,
    });
  },
  clearSession: () => {
    set({
      user_data: null,
      session: null,
      loading: false,
      error: null,
    });
  },
}));
