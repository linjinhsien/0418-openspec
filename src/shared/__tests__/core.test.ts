import { describe, it, expect } from 'vitest';
import * as gradeUtils from '../gradeUtils';
import { validateClimbInput, sortClimbs, mapsSearchUrl } from '../../climbs/climbsService';
import { computeStats } from '../../dashboard/stats';
import { getSuggestions, LocalRuleProvider } from '../../suggestions/suggestionsService';
import { createClimbRepository, createProfileRepository } from '../repositories';
import { t } from '../i18n';

const { isValidGrade, compareGrades, maxGrade, shiftGrade } = gradeUtils as any;

const climb = (o: Record<string, unknown> = {}): any => ({
  id: 'c1',
  routeName: 'Route',
  gradeSystem: 'v',
  grade: 'V3',
  date: '2024-01-01',
  location: 'Gym',
  result: 'sent',
  notes: '',
  createdAt: '2024-01-01T00:00:00.000Z',
  ...o,
});

function fakeStorage(): any {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => (m.has(k) ? m.get(k)! : null),
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  };
}

describe('gradeUtils', () => {
  it('isValidGrade', () => {
    expect(isValidGrade('v', 'V5')).toBe(true);
    expect(isValidGrade('v', '5.10a')).toBe(false);
    expect(isValidGrade('yds', '5.10a')).toBe(true);
  });
  it('compareGrades', () => {
    expect(compareGrades('yds', '5.10a', '5.9')).toBeGreaterThan(0);
    expect(() => compareGrades('yds', 'bad', '5.9')).toThrow();
  });
  it('maxGrade empty', () => {
    expect(maxGrade('v', [])).toBeNull();
  });
  it('shiftGrade clamps', () => {
    expect(shiftGrade('v', 'V0', -1)).toBe('V0');
    expect(shiftGrade('v', 'V17', 1)).toBe('V17');
  });
});

describe('climbsService', () => {
  const ok = { routeName: 'A', gradeSystem: 'v', grade: 'V3', date: '2024-01-01', location: 'Gym', result: 'sent', notes: '' };
  it('validate', () => {
    expect(JSON.stringify(validateClimbInput({ ...ok, routeName: '' } as any))).toMatch(/required/);
    expect(JSON.stringify(validateClimbInput({ ...ok, grade: '5.10a' } as any))).toMatch(/invalidGrade/);
    expect(validateClimbInput(ok as any)).toBeNull();
  });
  it('sortClimbs date desc', () => {
    const r = sortClimbs([
      climb({ id: 'a', date: '2024-01-01' }),
      climb({ id: 'b', date: '2024-03-01' }),
      climb({ id: 'c', date: '2024-02-01' }),
    ]);
    expect(r.map((c: any) => c.id)).toEqual(['b', 'c', 'a']);
  });
  it('mapsSearchUrl encodes', () => {
    const u = mapsSearchUrl('Taipei Gym & Co');
    expect(u).toContain('query=');
    expect(u).toContain(encodeURIComponent('Taipei Gym & Co'));
  });
});

describe('computeStats', () => {
  it('empty', () => {
    const s: any = computeStats([], 'v');
    expect(s.total).toBe(0);
    expect(s.successRate).toBe(0);
    expect(s.highestGrade).toBeNull();
  });
  it('mixed only counts sent in same system for highest', () => {
    const s: any = computeStats([
      climb({ id: '1', grade: 'V3', result: 'sent' }),
      climb({ id: '2', grade: 'V6', result: 'attempt' }),
      climb({ id: '3', grade: 'V4', result: 'sent' }),
    ], 'v');
    expect(s.total).toBe(3);
    expect(s.highestGrade).toBe('V4');
    expect(s.highestGrade).not.toBe('V6');
  });
});

describe('suggestions', () => {
  const input = { gradeSystem: 'v' as const, maxGrade: 'V4', style: 'bouldering' as const };
  it('returns 3 same style', async () => {
    const list = await getSuggestions(input);
    expect(list).toHaveLength(3);
    expect(list.every((x) => x.style === 'bouldering')).toBe(true);
  });
  it('falls back when provider throws', async () => {
    const bad = { suggest: async () => { throw new Error('boom'); } };
    const list = await getSuggestions(input, bad);
    expect(list).toHaveLength(3);
  });
});

describe('repositories', () => {
  it('climb roundtrip', () => {
    const repo: any = createClimbRepository(fakeStorage());
    const items = [climb({ id: 'a' }), climb({ id: 'b' })];
    repo.saveAll(items);
    expect(repo.list()).toEqual(items);
  });
  it('corrupt JSON gives []', () => {
    const s = fakeStorage();
    const repo: any = createClimbRepository(s);
    for (const k of ['climbs', 'climb', 'climbs.v1', 'app.climbs']) s.setItem(k, '{not json');
    expect(repo.list()).toEqual([]);
  });
  it('profile invalid enum falls back to default', () => {
    const s = fakeStorage();
    const repo = createProfileRepository(s);
    const def = repo.load();
    s.setItem('0418-openspec:profile', JSON.stringify({ displayName: 'A', gradeSystem: 'zzz', language: 'xx', style: 'nope' }));
    const p = repo.load();
    expect(p.displayName).toBe('A');
    expect(p.gradeSystem).toBe(def.gradeSystem);
    expect(p.language).toBe(def.language);
    expect(p.style).toBe(def.style);
  });
});

describe('i18n', () => {
  it('appTitle differs by locale', () => {
    expect((t as any)('zh-TW', 'appTitle')).not.toBe((t as any)('en', 'appTitle'));
  });
});
