import { create } from 'zustand';

import type {
  LoginInput,
  LoginResponse,
  RegisterInput,
  RegisterResponse,
  User,
} from '@/@types';
import { apolloClient } from '@/lib/apollo';
import { LOGIN } from '@/lib/graphql/mutations/login';
import { LOGOUT } from '@/lib/graphql/mutations/logout';
import { REGISTER } from '@/lib/graphql/mutations/register';
import {
  InvalidSessionError,
  requestSessionRefresh,
  type SessionData,
} from '@/lib/refresh-session';

type AuthStatus = 'loading' | 'authenticated' | 'anonymous' | 'error';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  status: AuthStatus;
  authError: string | null;

  sessionVersion: number;
  logoutPending: boolean;
  refreshSession: () => Promise<void>;

  setSession: (session: SessionData) => void;
  clearSession: () => void;
  restoreSession: () => Promise<void>;

  signUp: (data: RegisterInput) => Promise<boolean>;
  login: (data: LoginInput) => Promise<boolean>;
  logout: () => Promise<void>;
}

let refreshInFlight: Promise<void> | null = null;

const authenticatedState = (session: SessionData) => ({
  user: session.user,
  token: session.token,
  isAuthenticated: true,
  status: 'authenticated' as const,
  authError: null,
});

export const useAuthStore = create<AuthState>()((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  status: 'loading',
  authError: null,
  sessionVersion: 0,
  logoutPending: false,

  signUp: async (registerInput: RegisterInput) => {
    try {
      const { data } = await apolloClient.mutate<
        RegisterResponse,
        { data: RegisterInput }
      >({
        mutation: REGISTER,
        variables: {
          data: {
            name: registerInput.name,
            email: registerInput.email,
            password: registerInput.password,
          },
        },
      });

      if (data?.register) {
        await apolloClient.clearStore();
        get().setSession(data.register);
        return true;
      }

      return false;
    } catch (error) {
      console.error('Error signing up', error);
      throw error;
    }
  },

  login: async (loginInput: LoginInput) => {
    try {
      const { data } = await apolloClient.mutate<
        LoginResponse,
        { data: LoginInput }
      >({
        mutation: LOGIN,
        variables: {
          data: {
            email: loginInput.email,
            password: loginInput.password,
          },
        },
      });

      if (data?.login) {
        await apolloClient.clearStore();
        get().setSession(data.login);
        return true;
      }

      return false;
    } catch (error) {
      console.error('Error logging in', error);
      throw error;
    }
  },

  logout: async () => {
    if (get().logoutPending) return;

    set(state => ({
      logoutPending: true,
      sessionVersion: state.sessionVersion + 1,
    }));

    try {
      // Let an existing refresh finish writing its replacement cookie.
      await refreshInFlight?.catch(() => undefined);

      const { data } = await apolloClient.mutate<{ logout: boolean }>({
        mutation: LOGOUT,
        context: { skipAuthRefresh: true },
      });

      if (!data?.logout) throw new Error('Logout was not confirmed.');

      get().clearSession();
      await apolloClient.clearStore();
    } finally {
      set({ logoutPending: false });
    }
  },

  setSession: session => {
    set(state => ({
      ...authenticatedState(session),
      sessionVersion: state.sessionVersion + 1,
    }));
  },

  clearSession: () => {
    set(state => ({
      user: null,
      token: null,
      isAuthenticated: false,
      status: 'anonymous',
      authError: null,
      sessionVersion: state.sessionVersion + 1,
    }));
  },

  refreshSession: () => {
    const { user, sessionVersion, logoutPending } = get();

    if (logoutPending) {
      return Promise.reject(new Error('Logout is in progress.'));
    }

    if (refreshInFlight) return refreshInFlight;

    refreshInFlight = requestSessionRefresh()
      .then(async session => {
        if (get().sessionVersion !== sessionVersion) {
          throw new Error('The session changed during refresh.');
        }

        if (user && session.user.id !== user.id) {
          get().clearSession();
          await apolloClient.clearStore();
          throw new Error('The signed-in account changed in another tab.');
        }

        set(authenticatedState(session));
      })
      .catch(error => {
        if (
          error instanceof InvalidSessionError &&
          get().sessionVersion === sessionVersion
        ) {
          get().clearSession();
        }

        throw error;
      })
      .finally(() => {
        refreshInFlight = null;
      });

    return refreshInFlight;
  },

  restoreSession: async () => {
    const { status, sessionVersion } = get();

    if (status === 'authenticated' || status === 'anonymous') return;

    set({ status: 'loading', authError: null });

    try {
      await get().refreshSession();
    } catch {
      if (get().sessionVersion === sessionVersion) {
        set({
          status: 'error',
          authError: 'Não foi possível verificar sua sessão.',
        });
      }
    }
  },
}));
