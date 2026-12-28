import type { Climb } from '../shared/types';
import { maxGrade } from '../shared/gradeUtils';

export interface DashboardStats {
  total: number;
  sent: number;
  successRate: number;
  highestBySystem: { v: string | null; yds: string | null };
  monthly: {
    month: string;
    total: number;
    sent: number;
    highestV: string | null;
    highestYds: string | null;
  }[];
}

function highest(climbs: Climb[]): { v: string | null; yds: string | null } {
  const sent = climbs.filter((c) => c.result === 'sent');
  return {
    v: maxGrade('v', sent.filter((c) => c.gradeSystem === 'v').map((c) => c.grade)),
    yds: maxGrade('yds', sent.filter((c) => c.gradeSystem === 'yds').map((c) => c.grade)),
  };
}

export function computeStats(climbs: Climb[]): DashboardStats {
  const total = climbs.length;
  const sent = climbs.filter((c) => c.result === 'sent').length;
  const successRate = total === 0 ? 0 : Math.round((sent / total) * 100);

  const groups = new Map<string, Climb[]>();
  for (const c of climbs) {
    const month = c.date.slice(0, 7);
    const list = groups.get(month);
    if (list) list.push(c);
    else groups.set(month, [c]);
  }

  const monthly = [...groups.keys()]
    .sort()
    .map((month) => {
      const list = groups.get(month) as Climb[];
      const h = highest(list);
      return {
        month,
        total: list.length,
        sent: list.filter((c) => c.result === 'sent').length,
        highestV: h.v,
        highestYds: h.yds,
      };
    });

  return { total, sent, successRate, highestBySystem: highest(climbs), monthly };
}
