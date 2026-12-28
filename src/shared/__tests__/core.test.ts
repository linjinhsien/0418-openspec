import { describe, it, expect } from 'vitest';
import { isValidGrade, compareGrades, maxGrade, shiftGrade } from '../gradeUtils';
import { t } from '../i18n';
import { createClimbRepository, createProfileRepository } from '../repositories';
import type { Climb, Profile } from '../types';
import { validateProfile, normalizeProfile } from '../../profile/profileService';
import { validateClimbInput, sortClimbs, mapsSearchUrl } from '../../climbs/climbsService';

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

describe('climbsService', () => {
  const base = {
    routeName: 'R',
    gradeSystem: 'v' as const,
    grade: 'V3',
    date: '2025-01-01',
    location: 'gym',
    result: 'sent' as const,
    notes: '',
  };
  const mk = (id: string, date: string, createdAt: number): Climb => ({
    ...base,
    id,
    date,
    createdAt,
  });

  it('validateClimbInput required', () => {
    expect(validateClimbInput({ ...base, routeName: '  ' })).toBe('required');
    expect(validateClimbInput({ ...base, date: '' })).toBe('required');
  });

  it('validateClimbInput invalidGrade', () => {
    expect(validateClimbInput({ ...base, grade: '5.10a' })).toBe('invalidGrade');
  });

  it('validateClimbInput null', () => {
    expect(validateClimbInput(base)).toBeNull();
  });

  it('sortClimbs 日期降冪', () => {
    const list = [mk('a', '2025-01-01', 1), mk('b', '2025-03-01', 1), mk('c', '2025-02-01', 1)];
    expect(sortClimbs(list).map((c) => c.id)).toEqual(['b', 'c', 'a']);
  });

  it('mapsSearchUrl 編碼', () => {
    expect(mapsSearchUrl('A B&C')).toBe(
      'https://www.google.com/maps/search/?api=1&query=A%20B%26C',
    );
  });
});

describe('profileService', () => {
  const p = { displayName: 'x', gradeSystem: 'v', style: null, language: 'zh-TW' } as Profile;

  it('validateProfile 空白與 31 字元回 invalidDisplayName', () => {
    expect(validateProfile({ ...p, displayName: '   ' })).toBe('invalidDisplayName');
    expect(validateProfile({ ...p, displayName: 'a'.repeat(31) })).toBe('invalidDisplayName');
  });

  it('validateProfile 合法回 null', () => {
    expect(validateProfile({ ...p, displayName: '小岩' })).toBeNull();
    expect(validateProfile({ ...p, displayName: 'a'.repeat(30) })).toBeNull();
  });

  it('normalizeProfile trim 顯示名稱', () => {
    expect(normalizeProfile({ ...p, displayName: '  小岩  ' }).displayName).toBe('小岩');
  });
});

import { computeStats } from '../../dashboard/stats';

describe('computeStats', () => {
  const mk = (o: Partial<Climb>): Climb => ({
    id: 'x', routeName: 'R', gradeSystem: 'v', grade: 'V3', date: '2026-01-01',
    location: '', result: 'sent', notes: '', createdAt: 1, ...o,
  });
  it('empty', () => {
    const s = computeStats([]);
    expect(s.total).toBe(0);
    expect(s.successRate).toBe(0);
    expect(s.highestBySystem).toEqual({ v: null, yds: null });
    expect(s.monthly).toEqual([]);
  });
  it('sent only, per system, rounded rate', () => {
    const s = computeStats([
      mk({ id: '1', grade: 'V5' }),
      mk({ id: '2', grade: 'V8', result: 'attempt' }),
      mk({ id: '3', gradeSystem: 'yds', grade: '5.10a', result: 'attempt' }),
    ]);
    expect(s.successRate).toBe(33);
    expect(s.highestBySystem.v).toBe('V5');
    expect(s.highestBySystem.yds).toBeNull();
  });
  it('monthly chronological, attempt-only month has no grade', () => {
    const s = computeStats([
      mk({ id: '1', date: '2026-03-01', grade: 'V4' }),
      mk({ id: '2', date: '2026-01-01', grade: 'V2' }),
      mk({ id: '3', date: '2026-02-01', grade: 'V6', result: 'attempt' }),
    ]);
    expect(s.monthly.map((m) => m.month)).toEqual(['2026-01', '2026-02', '2026-03']);
    expect(s.monthly[1].highestV).toBeNull();
  });
});

import { getSuggestions } from '../../suggestions/suggestionsService';

describe('getSuggestions', () => {
  it('returns 3 same-style suggestions', async () => {
    const list = await getSuggestions({ gradeSystem: 'v', maxGrade: 'V4', style: 'bouldering' });
    expect(list).toHaveLength(3);
    expect(list.map((x) => x.grade)).toEqual(['V3', 'V4', 'V5']);
    expect(list.every((x) => x.style === 'bouldering')).toBe(true);
  });
  it('falls back when provider throws', async () => {
    const bad = { suggest: async () => { throw new Error('boom'); } };
    const list = await getSuggestions({ gradeSystem: 'yds', maxGrade: '5.10a', style: 'sport' }, bad);
    expect(list).toHaveLength(3);
    expect(list.every((x) => x.grade.startsWith('5.'))).toBe(true);
  });
  it('boundary grade still yields 3 valid suggestions', async () => {
    const list = await getSuggestions({ gradeSystem: 'v', maxGrade: 'V0', style: 'trad' });
    expect(list).toHaveLength(3);
    expect(list.every((x) => isValidGrade('v', x.grade))).toBe(true);
  });
});
