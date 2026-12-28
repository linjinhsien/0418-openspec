import type { Language } from './types';

const zhTW = {
  appTitle: '攀岩紀錄',
  storageUnavailable: '無法使用本機儲存空間，資料將不會被保留',
} as const;

export type MessageKey = keyof typeof zhTW;

const en: Record<MessageKey, string> = {
  appTitle: 'Climbing Log',
  storageUnavailable: 'Local storage is unavailable. Your data will not be saved.',
};

const messages: Record<string, Record<MessageKey, string>> = {
  'zh-TW': zhTW,
  en,
};

export function t(lang: Language, key: MessageKey): string {
  const table = messages[lang as string] ?? zhTW;
  return table[key] ?? zhTW[key];
}
