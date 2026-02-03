'use client';

import { createContext, use, useEffect, useState, ReactNode } from 'react';

// @project
import { AUTH_USER_KEY } from '@/config';
import { getUser } from '@/utils/api/auth';

// @types
import { User } from '@/types/auth';

type AuthContextType = {
  user: User | null;
  isProcessing: boolean;
};

/***************************  AUTH - CONTEXT & PROVIDER  ***************************/

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(true);

  const fetchUser = async () => {
    const { data, error } = await getUser();
    if (error || !data) {
      localStorage.removeItem(AUTH_USER_KEY);
      setUser(null);
      return;
    }

    setUser(data as unknown as User);
  };

  const manageUserData = async (localStorageData: string | null) => {
    const parsedAuthData = localStorageData ? JSON.parse(localStorageData) : null;
    if (parsedAuthData?.access_token) {
      setIsProcessing(true);
      await fetchUser();
      setIsProcessing(false);
    } else {
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    const localStorageData = typeof window !== 'undefined' ? localStorage.getItem(AUTH_USER_KEY) : null;
    manageUserData(localStorageData);

    const handleStorageEvent = (e: StorageEvent) => {
      if (e.storageArea === localStorage && e.key === AUTH_USER_KEY) {
        manageUserData(e.newValue);
      }
    };

    window.addEventListener('storage', handleStorageEvent);

    return () => {
      window.removeEventListener('storage', handleStorageEvent);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <AuthContext value={{ user, isProcessing }}>{children}</AuthContext>;
};

export const useAuth = () => {
  const context = use(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
