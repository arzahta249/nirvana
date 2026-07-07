import { id } from './dictionaries/id';
import { en } from './dictionaries/en';
import { zh } from './dictionaries/zh';
import { ar } from './dictionaries/ar';

export const dictionaries = {
  id,
  en,
  zh,
  ar,
};

export type LanguageCode = keyof typeof dictionaries;
export type TranslationKey = keyof typeof dictionaries.en;
