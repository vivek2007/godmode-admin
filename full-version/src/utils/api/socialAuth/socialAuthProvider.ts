// @project
import { SOCIAL_AUTH_PROVIDER } from '@/config';

export interface SocialAuthProvider {
  loginWithGoogle: () => Promise<Response>;
  loginWithFacebook?: () => Promise<Response>;
  getUser: () => Promise<Response>;
  signOut: () => Promise<Response>;
}

// Mapping of auth types to dynamic imports
const socialAuthProviderMapping: Record<string, () => Promise<SocialAuthProvider>> = {
  supabase: () => import('@/utils/api/socialAuth/supabase').then((mod) => mod.default as unknown as SocialAuthProvider),
  firebase: () => import('@/utils/api/socialAuth/firebase').then((mod) => mod.default as unknown as SocialAuthProvider)
};

// Dynamically loads and returns the auth provider based on SOCIAL_AUTH_PROVIDER.
export async function socialAuthProvider() {
  if (!SOCIAL_AUTH_PROVIDER) {
    return null; // or undefined
  }

  return await socialAuthProviderMapping[SOCIAL_AUTH_PROVIDER]();
}
