export type GradeSystem = 'v' | 'yds';
export type ClimbStyle = 'bouldering' | 'sport' | 'trad';
export type ClimbResult = 'sent' | 'attempt';
export type Language = 'zh-TW' | 'en';

export interface Climb {
  id: string;
  routeName: string;
  gradeSystem: GradeSystem;
  grade: string;
  date: string;
  location: string;
  result: ClimbResult;
  notes: string;
  createdAt: number;
}

export type ClimbInput = Omit<Climb, 'id' | 'createdAt'>;

export interface Profile {
  displayName: string;
  gradeSystem: GradeSystem;
  style: ClimbStyle;
  language: Language;
}

export const DEFAULT_PROFILE: Profile = {
  displayName: '',
  gradeSystem: 'v',
  style: 'bouldering',
  language: 'zh-TW',
};
