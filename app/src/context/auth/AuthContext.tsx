import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { saveLocalStorage } from '../storage/localStorage';
import { STORAGE_KEYS } from '../storage/keys';
import type { AuthState, SignInCredentials, SignUpCredentials, User } from './types';
import { MOCK_USERS, MOCK_PASSWORDS } from './mocks';

type AuthContextValue = AuthState & {
  signIn: (credentials: SignInCredentials) => Promise<{ success: boolean; error?: string }>;
  signUp: (credentials: SignUpCredentials) => Promise<{ success: boolean; error?: string }>;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const USERS_REGISTRY_KEY = 'streakup_users_registry';

interface UserRegistry {
  [email: string]: {
    user: User;
    password: string;
  };
}

const getUserRegistry = (): UserRegistry => {
  try {
    const stored = window.localStorage.getItem(USERS_REGISTRY_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
};

const saveUserRegistry = (registry: UserRegistry): void => {
  try {
    window.localStorage.setItem(USERS_REGISTRY_KEY, JSON.stringify(registry));
  } catch {
    console.warn('Failed to save user registry');
  }
};

const initializeUserRegistry = (): UserRegistry => {
  const registry = getUserRegistry();
  MOCK_USERS.forEach(user => {
    if (!registry[user.email]) {
      registry[user.email] = {
        user,
        password: MOCK_PASSWORDS[user.email] || '',
      };
    }
  });
  saveUserRegistry(registry);
  return registry;
};

const generateUserId = (): string => {
  return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    initializeUserRegistry();
    const storedUser = saveLocalStorage.getItem(STORAGE_KEYS.user);
    if (storedUser) {
      setUser(storedUser);
      setIsAuthenticated(true);
    }
  }, []);

  const signIn = async (
    credentials: SignInCredentials
  ): Promise<{ success: boolean; error?: string }> => {
    const registry = getUserRegistry();
    const userData = registry[credentials.email];

    if (userData && userData.password === credentials.password) {
      setUser(userData.user);
      setIsAuthenticated(true);
      saveLocalStorage.setItem(STORAGE_KEYS.user, userData.user);
      return { success: true };
    }

    return { success: false, error: 'Invalid email or password' };
  };

  const signUp = async (
    credentials: SignUpCredentials
  ): Promise<{ success: boolean; error?: string }> => {
    const registry = getUserRegistry();

    if (registry[credentials.email]) {
      return { success: false, error: 'User with this email already exists' };
    }

    const newUser: User = {
      id: generateUserId(),
      email: credentials.email,
      name: credentials.name,
      createdAt: new Date().toISOString(),
    };

    registry[credentials.email] = {
      user: newUser,
      password: credentials.password,
    };
    saveUserRegistry(registry);

    setUser(newUser);
    setIsAuthenticated(true);
    saveLocalStorage.setItem(STORAGE_KEYS.user, newUser);

    return { success: true };
  };

  const signOut = () => {
    setUser(null);
    setIsAuthenticated(false);
    saveLocalStorage.removeItem(STORAGE_KEYS.user);
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      signIn,
      signUp,
      signOut,
    }),
    [user, isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within <AuthProvider>');
  }
  return ctx;
};
