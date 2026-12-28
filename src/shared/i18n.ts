import type { Language } from './types';

const zhTW = {
  appTitle: '攀岩紀錄',
  storageUnavailable: '無法使用本機儲存空間，資料將不會被保留',
  tabClimbs: '攀登紀錄',
  routeName: '路線名稱',
  gradeSystem: '難度系統',
  grade: '難度',
  date: '日期',
  location: '地點',
  result: '結果',
  sent: '完攀',
  attempt: '嘗試',
  notes: '備註',
  addClimb: '新增紀錄',
  delete: '刪除',
  emptyClimbs: '尚無攀登紀錄，快新增第一筆吧！',
  required: '此欄位為必填',
  invalidGrade: '難度格式不正確',
  mapsLink: '在地圖中開啟',
  gradeV: 'V 級（抱石）',
  gradeYds: 'YDS 級（耶魯分級）',
  confirmDelete: '確定要刪除這筆紀錄嗎？',
  tabProfile: '個人檔案',
  displayName: '顯示名稱',
  language: '語言',
  save: '儲存',
  saved: '已儲存',
  style: '攀登類型',
  bouldering: '抱石',
  sport: '運動攀登',
  trad: '傳統攀登',
  invalidDisplayName: '顯示名稱須為 1 至 30 個字元',
  styleUnset: '未設定',
} as const;

export type MessageKey = keyof typeof zhTW;

const en: Record<MessageKey, string> = {
  appTitle: 'Climbing Log',
  storageUnavailable: 'Local storage is unavailable. Your data will not be saved.',
  tabClimbs: 'Climbs',
  routeName: 'Route name',
  gradeSystem: 'Grade system',
  grade: 'Grade',
  date: 'Date',
  location: 'Location',
  result: 'Result',
  sent: 'Sent',
  attempt: 'Attempt',
  notes: 'Notes',
  addClimb: 'Add climb',
  delete: 'Delete',
  emptyClimbs: 'No climbs yet. Add your first one!',
  required: 'This field is required',
  invalidGrade: 'Invalid grade format',
  mapsLink: 'Open in Maps',
  gradeV: 'V scale (bouldering)',
  gradeYds: 'YDS (Yosemite Decimal System)',
  confirmDelete: 'Delete this climb?',
  tabProfile: 'Profile',
  displayName: 'Display name',
  language: 'Language',
  save: 'Save',
  saved: 'Saved',
  style: 'Style',
  bouldering: 'Bouldering',
  sport: 'Sport',
  trad: 'Trad',
  invalidDisplayName: 'Display name must be 1-30 characters',
  styleUnset: 'Not set',
};

const messages: Record<string, Record<MessageKey, string>> = {
  'zh-TW': zhTW,
  en,
};

export function t(lang: Language, key: MessageKey): string {
  const table = messages[lang as string] ?? zhTW;
  return table[key] ?? zhTW[key];
}
