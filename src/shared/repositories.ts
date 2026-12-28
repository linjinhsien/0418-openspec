import type { Climb, Profile } from './types';
import { DEFAULT_PROFILE } from './types';

export interface ClimbRepository {
  list(): Climb[];
  saveAll(climbs: Climb[]): boolean;
}

export interface ProfileRepository {
  load(): Profile;
  save(p: Profile): boolean;
}

const CLIMBS_KEY = '0418-openspec:climbs';
const PROFILE_KEY = '0418-openspec:profile';

type Store = Pick<Storage, 'getItem' | 'setItem'>;

function resolveStorage(storage?: Storage | null): Storage | null {
  if (storage === null) return null;
  if (storage !== undefined) return storage;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // localStorage inaccessible
  }
  return null;
}

function createMemoryStore(): Store {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => (map.has(k) ? (map.get(k) as string) : null),
    setItem: (k: string, v: string) => {
      map.set(k, v);
    },
  };
}

function pickStore(storage?: Storage | null): Store {
  return resolveStorage(storage) ?? createMemoryStore();
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

export function createClimbRepository(storage?: Storage | null): ClimbRepository {
  const store = pickStore(storage);
  return {
    list(): Climb[] {
      try {
        const raw = store.getItem(CLIMBS_KEY);
        if (raw == null) return [];
        const data: unknown = JSON.parse(raw);
        if (!Array.isArray(data)) return [];
        return data.filter(
          (item): item is Climb =>
            isRecord(item) &&
            typeof item.id === 'string' &&
            typeof item.routeName === 'string' &&
            typeof item.grade === 'string' &&
            typeof item.date === 'string',
        );
      } catch {
        return [];
      }
    },
    saveAll(climbs: Climb[]): boolean {
      try {
        store.setItem(CLIMBS_KEY, JSON.stringify(climbs));
        return true;
      } catch {
        return false;
      }
    },
  };
}

export function createProfileRepository(storage?: Storage | null): ProfileRepository {
  const store = pickStore(storage);
  return {
    load(): Profile {
      try {
        const raw = store.getItem(PROFILE_KEY);
        if (raw == null) return { ...DEFAULT_PROFILE };
        const data: unknown = JSON.parse(raw);
        if (!isRecord(data)) return { ...DEFAULT_PROFILE };
        return {
          displayName: typeof data.displayName === 'string' ? data.displayName : DEFAULT_PROFILE.displayName,
          gradeSystem: data.gradeSystem === 'v' || data.gradeSystem === 'yds' ? data.gradeSystem : DEFAULT_PROFILE.gradeSystem,
          style: data.style === 'bouldering' || data.style === 'sport' || data.style === 'trad' ? data.style : DEFAULT_PROFILE.style,
          language: data.language === 'zh-TW' || data.language === 'en' ? data.language : DEFAULT_PROFILE.language,
        };
      } catch {
        return { ...DEFAULT_PROFILE };
      }
    },
    save(p: Profile): boolean {
      try {
        store.setItem(PROFILE_KEY, JSON.stringify(p));
        return true;
      } catch {
        return false;
      }
    },
  };
}

export const climbRepository = createClimbRepository();
export const profileRepository = createProfileRepository();

export function storageAvailable(): boolean {
  try {
    const key = '0418-openspec:probe';
    window.localStorage.setItem(key, '1');
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
