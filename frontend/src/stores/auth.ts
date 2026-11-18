import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type {
  LoginInput,
  LoginResponse,
  RegisterInput,
  RegisterResponse,
  User,
} from '@/@types';
import { apolloClient } from '@/lib/apollo';
import { LOGIN } from '@/lib/graphql/mutations/login';
import { REGISTER } from '@/lib/graphql/mutations/register';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  signUp: (data: RegisterInput) => Promise<boolean>;
  login: (data: LoginInput) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    set => ({
      user: null,
      token: null,
      isAuthenticated: false,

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
            const { token, user } = data.register;

            set({
              user,
              token,
              isAuthenticated: true,
            });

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
            const { token, user } = data.login;

            apolloClient.clearStore();

            set({
              user,
              token,
              isAuthenticated: true,
            });

            return true;
          }

          return false;
        } catch (error) {
          console.error('Error logging in', error);
          throw error;
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });

        apolloClient.clearStore();
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
