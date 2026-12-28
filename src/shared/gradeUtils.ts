import type { GradeSystem } from './types';

export const V_GRADES: readonly string[] = [
  'V0', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6', 'V7', 'V8',
  'V9', 'V10', 'V11', 'V12', 'V13', 'V14', 'V15', 'V16', 'V17',
];

export const YDS_GRADES: readonly string[] = [
  '5.6', '5.7', '5.8', '5.9',
  '5.10a', '5.10b', '5.10c', '5.10d',
  '5.11a', '5.11b', '5.11c', '5.11d',
  '5.12a', '5.12b', '5.12c', '5.12d',
  '5.13a', '5.13b', '5.13c', '5.13d',
  '5.14a', '5.14b', '5.14c', '5.14d',
  '5.15a', '5.15b', '5.15c', '5.15d',
];

export function gradesFor(system: GradeSystem): readonly string[] {
  return system === 'yds' ? YDS_GRADES : V_GRADES;
}

export function isValidGrade(system: GradeSystem, grade: string): boolean {
  return gradesFor(system).includes(grade);
}

function indexOfGrade(system: GradeSystem, grade: string): number {
  const i = gradesFor(system).indexOf(grade);
  if (i < 0) {
    throw new Error(`Invalid grade "${grade}" for system ${String(system)}`);
  }
  return i;
}

/** Negative if a < b, 0 if equal, positive if a > b. Throws on invalid grade. */
export function compareGrades(system: GradeSystem, a: string, b: string): number {
  return indexOfGrade(system, a) - indexOfGrade(system, b);
}

/** Hardest valid grade, ignoring invalid ones. Returns null if none. */
export function maxGrade(system: GradeSystem, grades: readonly string[]): string | null {
  const list = gradesFor(system);
  let best = -1;
  for (const g of grades) {
    const i = list.indexOf(g);
    if (i > best) best = i;
  }
  return best < 0 ? null : list[best];
}

/** Move a grade by `steps` (positive = harder), clamped to the system's range. */
export function shiftGrade(system: GradeSystem, grade: string, steps: number): string {
  const list = gradesFor(system);
  const i = indexOfGrade(system, grade);
  const next = Math.min(list.length - 1, Math.max(0, i + steps));
  return list[next];
}
