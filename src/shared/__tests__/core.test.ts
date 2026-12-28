import { describe, it, expect } from 'vitest';
import { isValidGrade, compareGrades, maxGrade, shiftGrade } from '../gradeUtils';
import { t } from '../i18n';
import { createClimbRepository, createProfileRepository } from '../repositories';
import type { Climb } from '../types';

function fakeStorage(initial: Record<string, string> = {}): Storage {
  const map = new Map<string, string>(Object.entries(initial));
  return {
    get length() {
      return map.size;
    },
    clear: () => map.clear(),
    getItem: (k: string) => (map.has(k) ? (map.get(k) as string) : null),
    key: (i: number) => Array.from(map.keys())[i] ?? null,
    removeItem: (k: string) => {
      map.delete(k);
    },
    setItem: (k: string, v: string) => {
      map.set(k, v);
    },
  };
}

describe('gradeUtils', () => {
  it('isValidGrade', () => {
    expect(isValidGrade('v', 'V3')).toBe(true);
    expect(isValidGrade('v', '5.10a')).toBe(false);
    expect(isValidGrade('yds', '5.10a')).toBe(true);
    expect(isValidGrade('yds', 'V3')).toBe(false);
  });

  it('compareGrades', () => {
    expect(compareGrades('v', 'V2', 'V5')).toBeLessThan(0);
    expect(compareGrades('v', 'V5', 'V2')).toBeGreaterThan(0);
    expect(compareGrades('yds', '5.10a', '5.10a')).toBe(0);
    expect(() => compareGrades('v', 'X', 'V1')).toThrow();
  });

  it('maxGrade', () => {
    expect(maxGrade('v', ['V1', 'V4', 'V2'])).toBe('V4');
    expect(maxGrade('v', ['bad'])).toBeNull();
    expect(maxGrade('v', [])).toBeNull();
  });

  it('shiftGrade clamp', () => {
    expect(shiftGrade('v', 'V3', 2)).toBe('V5');
    expect(shiftGrade('v', 'V0', -3)).toBe('V0');
    expect(shiftGrade('v', 'V17', 5)).toBe('V17');
    expect(shiftGrade('yds', '5.6', -1)).toBe('5.6');
    expect(shiftGrade('yds', '5.15d', 1)).toBe('5.15d');
  });
});

describe('i18n', () => {
  it('兩語 appTitle 不同', () => {
    expect(t('zh-TW', 'appTitle')).toBe('攀岩紀錄');
    expect(t('en', 'appTitle')).not.toBe(t('zh-TW', 'appTitle'));
  });
});

describe('repositories', () => {
  const climb: Climb = {
    id: 'c1',
    routeName: 'R',
    gradeSystem: 'v',
    grade: 'V3',
    date: '2025-01-01',
    location: 'gym',
    result: 'sent',
    notes: '',
    createdAt: 1,
  };

  it('climb roundtrip', () => {
    const storage = fakeStorage();
    expect(createClimbRepository(storage).saveAll([climb])).toBe(true);
    expect(createClimbRepository(storage).list()).toEqual([climb]);
  });

  it('毀損 JSON 回 []', () => {
    const storage = fakeStorage({ 'redo-5rounds:climbs': '{not json' });
    expect(createClimbRepository(storage).list()).toEqual([]);
  });

  it('profile 無效列舉回預設且 style 為 null', () => {
    const storage = fakeStorage({
      'redo-5rounds:profile': JSON.stringify({
        displayName: 'A',
        gradeSystem: 'bad',
        style: 'bad',
        language: 'bad',
      }),
    });
    const p = createProfileRepository(storage).load();
    expect(p.displayName).toBe('A');
    expect(p.gradeSystem).toBe('v');
    expect(p.language).toBe('zh-TW');
    expect(p.style).toBeNull();
  });
});
