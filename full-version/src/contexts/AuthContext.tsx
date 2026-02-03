'use client';

import { createContext, use, useEffect, useState, ReactNode } from 'react';

// @project
import { AUTH_USER_KEY } from '@/config';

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

  const manageUserData = async (localStorageData: string | null) => {
    const parsedAuthData = localStorageData ? JSON.parse(localStorageData) : null;
    
    console.log('🔍 AuthContext checking data:', parsedAuthData);
    
    // ✅ FIXED: Check for 'token' (Rails format) instead of 'access_token'
    if (parsedAuthData?.token && parsedAuthData?.user) {
      console.log('✅ Valid auth data found, setting user:', parsedAuthData.user);
      setUser(parsedAuthData.user as User);
      setIsProcessing(false);
    } else {
      console.log('❌ No valid auth data, clearing user');
      setUser(null);
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    const localStorageData = typeof window !== 'undefined' ? localStorage.getItem(AUTH_USER_KEY) : null;
    console.log('📦 Initial localStorage data:', localStorageData);
    manageUserData(localStorageData);

    const handleStorageEvent = (e: StorageEvent) => {
      if (e.storageArea === localStorage && e.key === AUTH_USER_KEY) {
        console.log('🔄 Storage event detected');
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