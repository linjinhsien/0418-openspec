import type { Climb, ClimbInput } from '../shared/types';
import { isValidGrade } from '../shared/gradeUtils';

export type ValidationError = 'required' | 'invalidGrade' | null;

export function validateClimbInput(input: ClimbInput): ValidationError {
  if (
    !input.routeName?.trim() ||
    !input.date ||
    (input.result !== 'sent' && input.result !== 'attempt')
  ) {
    return 'required';
  }
  if (!isValidGrade(input.gradeSystem, input.grade)) return 'invalidGrade';
  return null;
}

export function sortClimbs(climbs: Climb[]): Climb[] {
  return [...climbs].sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return b.createdAt - a.createdAt;
  });
}

export function mapsSearchUrl(location: string): string {
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(location);
}

export function createClimb(input: ClimbInput, now: number = Date.now()): Climb {
  const id = globalThis.crypto?.randomUUID?.() ?? String(now) + Math.random();
  return { ...input, id, createdAt: now } as Climb;
}
