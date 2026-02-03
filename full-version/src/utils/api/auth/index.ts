// @project
import { AUTH_CONFIG_KEY, AUTH_PROVIDER, AUTH_USER_KEY } from '@/config';
import { AuthType } from '@/enum';
import { authProvider } from '@/utils/api/auth/authProvider';
import { socialAuthProvider } from '@/utils/api/socialAuth/socialAuthProvider';
import { attempt } from '@/utils/attempt';
import { authConfigManager } from '@/utils/authConfigManager';
import axiosServices from '@/utils/axios';

// @types
import { LoginFormData } from '@/types/auth';

type FormData = Record<string, unknown>;

export async function login(formData: LoginFormData) {
  localStorage.removeItem(AUTH_CONFIG_KEY);
  
  // Call Rails API directly
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';
  
  console.log('🔐 Login attempt:', formData.email);
  console.log('🌐 API URL:', `${API_URL}/login`);
  
  try {
    const response = await fetch(`${API_URL}/login`, {  // ← FIXED: parenthesis here!
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    console.log('📡 Response status:', response.status);

    if (!response.ok) {
      const error = await response.json();
      console.error('❌ Login failed:', error);
      return { data: null, error: error.error || 'Login failed' };
    }

    const data = await response.json();
    console.log('✅ Login successful:', data);
    return { data, error: null };
  } catch (error) {
    console.error('💥 Network error:', error);
    return { data: null, error: 'Network error. Please try again.' };
  }
}

export async function signUp(formData: FormData) {
  localStorage.removeItem(AUTH_CONFIG_KEY);
  return attempt(axiosServices.post('/api/auth/signUp', formData));
}

export async function getUser() {
  const isSocial = authConfigManager.isSocialLogin();
  if (isSocial) {
    const socialAuthHandler = await socialAuthProvider();
    if (socialAuthHandler) {
      return attempt(socialAuthHandler.getUser());
    } else {
      return { data: null, error: 'Social auth provider not configured' };
    }
  } else {
    return attempt(axiosServices.get('/api/auth/getUser'));
  }
}

export async function forgotPassword(formData: FormData) {
  localStorage.removeItem(AUTH_CONFIG_KEY);
  return attempt(axiosServices.post('/api/auth/forgotPassword', formData));
}

export async function resetPassword(formData: FormData) {
  localStorage.removeItem(AUTH_CONFIG_KEY);
  return attempt(axiosServices.post('/api/auth/resetPassword', formData));
}

export async function verifyOtp(formData: FormData) {
  localStorage.removeItem(AUTH_CONFIG_KEY);
  return attempt(axiosServices.post('/api/auth/verifyOtp', formData));
}

export async function resendOtp(formData: FormData) {
  localStorage.removeItem(AUTH_CONFIG_KEY);
  return attempt(axiosServices.post('/api/auth/resend', formData));
}

export async function logout() {
  const isSocial = authConfigManager.isSocialLogin();
  if (isSocial) {
    const socialAuthHandler = await socialAuthProvider();
    if (socialAuthHandler) {
      await attempt(socialAuthHandler.signOut());
    }
  } else if (AUTH_PROVIDER === AuthType.FIREBASE) {
    const authHandler = await authProvider();
    await attempt(authHandler.signOut());
  } else {
    await axiosServices.post('/api/auth/signOut');
  }
  localStorage.removeItem(AUTH_USER_KEY);
  window.location.pathname = '/login';
  return { data: { message: 'Loggedout' }, error: null };
}

export async function loginWithGoogle() {
  const socialAuthHandler = await socialAuthProvider();
  if (socialAuthHandler) {
    if (!socialAuthHandler.loginWithGoogle) {
      return { data: null, error: 'Login with Google not supported by current provider' };
    }
    return attempt(socialAuthHandler.loginWithGoogle());
  } else {
    return { data: null, error: 'Social auth provider not configured' };
  }
}

export async function loginWithFacebook() {
  const socialAuthHandler = await socialAuthProvider();
  if (socialAuthHandler) {
    if (!socialAuthHandler.loginWithFacebook) {
      return { data: null, error: 'Login with Facebook not supported by current provider' };
    }
    return attempt(socialAuthHandler.loginWithFacebook());
  } else {
    return { data: null, error: 'Social auth provider not configured' };
  }
}