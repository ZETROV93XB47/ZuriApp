import React, { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppUser } from '../types';
import { currentUser as mockUser } from '../data/users';

type AuthState = 'LOADING' | 'ONBOARDING' | 'AUTHENTICATED' | 'UNAUTHENTICATED';

interface AuthContextValue {
  state: AuthState;
  user: AppUser | null;
  completeOnboarding: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  resetOnboarding: () => Promise<void>;
}

const ONBOARDING_KEY = '@zury/onboarded';
const AUTH_KEY = '@zury/auth';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AuthState>('LOADING');
  const [user, setUser] = useState<AppUser | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const onboarded = await AsyncStorage.getItem(ONBOARDING_KEY);
        const auth = await AsyncStorage.getItem(AUTH_KEY);
        if (!onboarded) {
          setState('ONBOARDING');
        } else if (auth) {
          setUser(mockUser);
          setState('AUTHENTICATED');
        } else {
          setState('UNAUTHENTICATED');
        }
      } catch {
        setState('ONBOARDING');
      }
    })();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      state,
      user,
      completeOnboarding: async () => {
        await AsyncStorage.setItem(ONBOARDING_KEY, '1');
        setState('UNAUTHENTICATED');
      },
      login: async (_email: string, _password: string) => {
        await AsyncStorage.setItem(AUTH_KEY, '1');
        setUser(mockUser);
        setState('AUTHENTICATED');
      },
      logout: async () => {
        await AsyncStorage.removeItem(AUTH_KEY);
        setUser(null);
        setState('UNAUTHENTICATED');
      },
      resetOnboarding: async () => {
        await AsyncStorage.multiRemove([ONBOARDING_KEY, AUTH_KEY]);
        setUser(null);
        setState('ONBOARDING');
      },
    }),
    [state, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
