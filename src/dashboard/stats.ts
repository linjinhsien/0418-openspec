import type { Climb, GradeSystem } from '../shared/types';
import { maxGrade } from '../shared/gradeUtils';

export interface DashboardStats {
  total: number;
  sent: number;
  successRate: number;
  highestGrade: string | null;
  monthly: { month: string; total: number; sent: number }[];
}

export function computeStats(climbs: Climb[], system: GradeSystem): DashboardStats {
  const total = climbs.length;
  const sentClimbs = climbs.filter((c) => c.result === 'sent');
  const sent = sentClimbs.length;
  const successRate = total === 0 ? 0 : Math.round((sent / total) * 100);

  const grades = sentClimbs
    .filter((c) => c.gradeSystem === system)
    .map((c) => c.grade);
  const highestGrade = grades.length === 0 ? null : maxGrade(system, grades) ?? null;

  const map = new Map<string, { month: string; total: number; sent: number }>();
  for (const c of climbs) {
    const month = String(c.date).slice(0, 7);
    let m = map.get(month);
    if (!m) {
      m = { month, total: 0, sent: 0 };
      map.set(month, m);
    }
    m.total += 1;
    if (c.result === 'sent') m.sent += 1;
  }
  const monthly = [...map.values()].sort((a, b) => (a.month < b.month ? -1 : a.month > b.month ? 1 : 0));

  return { total, sent, successRate, highestGrade, monthly };
}
