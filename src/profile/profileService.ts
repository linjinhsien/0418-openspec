import type { Profile } from '../shared/types';

export function validateProfile(p: Profile): 'invalidDisplayName' | null {
  const len = p.displayName.trim().length;
  return len >= 1 && len <= 30 ? null : 'invalidDisplayName';
}

export function normalizeProfile(p: Profile): Profile {
  return { ...p, displayName: p.displayName.trim() };
}
