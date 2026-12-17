import type { Me } from './types';

/** Where each kind of user lands after signing in. */
export function homeFor(me: Me): '/super' | '/onboarding' | '/admin' {
  if (me.role === 'super_admin') return '/super';
  if (me.needsGym) return '/onboarding';
  return '/admin';
}
